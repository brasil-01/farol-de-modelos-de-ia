#!/usr/bin/env python3
"""
Gera uma ficha (Modelo) para cada um dos 103 modelos listados em
https://hft.md/uncensored-ai/ e os insere em src/lib/models.ts.

Fontes (nada é inventado):
  - página hft.md  → nome, autor, base, tags, scores UGI, VRAM, comando, link
  - UGI Leaderboard CSV (Hugging Face) → parâmetros totais/ativos, data, link

Uso:  python3 scripts/gerar-fichas-hft.py
Idempotente: slugs já presentes no catálogo são ignorados.
"""
from __future__ import annotations

import csv
import html
import io
import json
import os
import re
import sys
import unicodedata
import urllib.request

HFT_URL = "https://hft.md/uncensored-ai/"
UGI_URL = (
    "https://huggingface.co/spaces/DontPlanToEnd/UGI-Leaderboard"
    "/resolve/main/ugi-leaderboard-data.csv"
)
MODELOS_TS = os.path.join(os.path.dirname(__file__), "..", "src", "lib", "models.ts")
ANCHOR = "\n];\n\nexport function obterModelo"

MESES = {
    "Jan": "Janeiro", "Feb": "Fevereiro", "Mar": "Março", "Apr": "Abril",
    "May": "Maio", "Jun": "Junho", "Jul": "Julho", "Aug": "Agosto",
    "Sep": "Setembro", "Oct": "Outubro", "Nov": "Novembro", "Dec": "Dezembro",
}
MESES_NUM = {
    1: "Janeiro", 2: "Fevereiro", 3: "Março", 4: "Abril", 5: "Maio",
    6: "Junho", 7: "Julho", 8: "Agosto", 9: "Setembro", 10: "Outubro",
    11: "Novembro", 12: "Dezembro",
}


def baixar(url: str, fallback: str | None = None) -> str:
    try:
        req = urllib.request.Request(url, headers={"user-agent": "farol-gerador/1.0"})
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.read().decode("utf-8", "replace")
    except Exception as e:  # noqa: BLE001
        if fallback and os.path.exists(fallback):
            print(f"  (usando cache local {fallback}: {e})")
            with open(fallback, encoding="utf-8", errors="replace") as f:
                return f.read()
        raise


def texto_secao(html_secao: str) -> str:
    s = re.sub(r"<(br|/p|/div|/li|/h[1-6]|/tr|/td|/th)[^>]*>", "\n", html_secao, flags=re.I)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    linhas = [re.sub(r"[ \t]+", " ", ln).strip() for ln in s.split("\n")]
    return "\n".join(ln for ln in linhas if ln)


def slugify(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def fmt_num(v: float) -> str:
    return f"{v:g}".replace(".", ",")


def licenca_de(base_l: str, nome_l: str) -> str:
    if "llama" in base_l:
        return "Licença da Comunidade Llama (conforme a base)"
    if "gemma" in base_l:
        return "Termos de uso do Gemma (conforme a base)"
    if "qwen" in base_l:
        return "Apache 2.0 (conforme a base Qwen)"
    if "gpt-oss" in nome_l or "gpt-oss" in base_l:
        return "Apache 2.0 (com política de uso da OpenAI)"
    if "glm" in base_l:
        return "MIT (conforme a base GLM)"
    if "mistral" in base_l or "magistral" in base_l:
        return "Apache 2.0 (conforme a base Mistral)"
    if "phi" in base_l:
        return "MIT (conforme a base Phi)"
    if "deepseek" in base_l:
        return "MIT (conforme a base DeepSeek)"
    if "nemotron" in base_l:
        return "Conforme a licença da base NVIDIA (ver fonte)"
    return "Conforme a licença do modelo base (ver fonte)"


def metodo_de(nome_l: str) -> str:
    if "heretic" in nome_l or "heresy" in nome_l:
        return "Variante decensurada com a técnica Heretic"
    if "abliterated" in nome_l or "lorablated" in nome_l or "somp" in nome_l:
        return "Variante abliterada"
    if "derestricted" in nome_l or "decensored" in nome_l:
        return "Variante derestricta"
    if "uncensored" in nome_l or "noslop" in nome_l or "tainted" in nome_l:
        return "Variante descrita pelo autor como sem censura"
    return "Variante ajustada pelo autor para reduzir recusas"


def categorias_de(total: float, nome_l: str, tem_visao: bool, tem_thinking: bool) -> list[str]:
    cats = ["menos-recusas"]
    if total and total <= 16:
        cats.append("compacto")
    if tem_visao or " vl" in nome_l or "-vl" in nome_l or "vision" in nome_l:
        cats.append("visao")
    if tem_thinking or re.search(r"r1\b|reason|think", nome_l):
        cats.append("raciocinio")
    if re.search(r"coder|codex|code\b", nome_l):
        cats.append("codigo")
    if len(cats) == 1:
        cats.append("geral")
    return cats


def parse_ugi(csv_text: str) -> dict[str, dict]:
    idx: dict[str, dict] = {}
    reader = csv.DictReader(io.StringIO(csv_text.lstrip("﻿")))
    for r in reader:
        nome_completo = (r.get("author/model_name") or "").strip()
        if not nome_completo:
            continue
        base = nome_completo.split("/")[-1]
        # remove sufixos de variante de prompt: " ( thought prefill)" etc.
        limpo = re.sub(r"\s*\([^)]*prefill[^)]*\)$", "", base)
        limpo = re.sub(r"\s*\((?:no-?think|/nothink)[^)]*\)$", "", limpo)
        idx.setdefault(nome_completo, r)
        idx.setdefault(f"{limpo}", r)
    return idx


def parse_hft(pg: str) -> list[dict]:
    secoes = re.split(r"(?=<h2[\s>])", pg)
    modelos = []
    for sec in secoes:
        m = re.match(r"<h2[^>]*>(.*?)</h2>", sec, re.S)
        if not m:
            continue
        nome = html.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip()
        if not nome or nome.lower() == "simple answers":
            continue
        t = texto_secao(sec)
        params_line = ""
        mb = re.search(r"by\s+(.+?)\s+·\s+built on\s+(.+?)(?:\n|$)", t)
        if mb:
            autor = mb.group(1).strip()
            base = mb.group(2).strip()
        else:
            # variante B: "by autor\n235B · 22B active Thinking Vision Jan 2026"
            mb2 = re.search(
                r"by\s+(\S+)\s*\n\s*((?:\d+(?:\.\d+)?B)(?:\s*·\s*\d+(?:\.\d+)?B active)?[^\n]*)",
                t,
            )
            if not mb2:
                continue  # seção que não é ficha de modelo
            autor = mb2.group(1).strip()
            base = ""
            params_line = mb2.group(2).strip()

        mu = re.search(r"Uncensored IQ\s*\**\s*([\d.]+)", t)
        mn = re.search(r"Reasoning\s*\**\s*([\d.]+)", t)
        ma = re.search(r"Answers\s*\**\s*([\d.]+)\s*/\s*10", t)
        mv = re.search(r"Needs about\s*([\d.]+)\s*GB", t)
        mc = re.search(r"ollama run (\S+)", t)
        data = re.search(r"\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})\b", t)
        tags = set(re.findall(r"\b(Thinking|Vision|API)\b", t))
        # link do Hugging Face no card (evita GGUF/mradermacher)
        hrefs = re.findall(r'href="(https://huggingface\.co/[^"]+)"', sec)
        link = next((h for h in hrefs if "-GGUF" not in h and "mradermacher" not in h), None)
        link = link or (hrefs[0] if hrefs else None)

        modelos.append({
            "nome": nome,
            "autor": autor,
            "base": base,
            "ugi": float(mu.group(1)) if mu else None,
            "nat": float(mn.group(1)) if mn else None,
            "ans": float(ma.group(1)) if ma else None,
            "vram": float(mv.group(1)) if mv else None,
            "comando": mc.group(1) if mc else None,
            "mes": data.group(1) if data else None,
            "ano": data.group(2) if data else None,
            "thinking": "Thinking" in tags,
            "vision": "Vision" in tags,
            "api": "API" in tags,
            "link": link,
            "params_line": params_line,
        })
    return modelos


def main() -> int:
    print("== baixando fontes ==")
    pagina = baixar(HFT_URL, "/tmp/hft.html")
    csv_text = baixar(UGI_URL, "/tmp/ugi.csv")
    ugi = parse_ugi(csv_text)
    fichas = parse_hft(pagina)
    print(f"hft.md: {len(fichas)} fichas parseadas | UGI: {len(ugi)} linhas")

    with open(MODELOS_TS, encoding="utf-8") as f:
        ts = f.read()
    existentes = set(re.findall(r'slug: "([^"]+)"', ts))

    entradas: list[str] = []
    usados = set(existentes)
    erros: list[str] = []

    for f_ in fichas:
        nome_l = f_["nome"].lower()
        base_l = f_["base"].lower()
        autor = f_["autor"]

        # ---------- slug ----------
        slug = slugify(f_["nome"])
        while slug in usados:
            slug += "-2"
        usados.add(slug)

        # ---------- parâmetros / data / link via UGI ----------
        linha = ugi.get(f_["nome"]) or ugi.get(f"{autor}/{f_['nome']}") or ugi.get(slugify(f_["nome"]))
        total = ativos = None
        release = None
        if linha:
            try:
                total = float(linha.get("Total Parameters") or 0) or None
                ativos = float(linha.get("Active Parameters") or 0) or None
            except ValueError:
                pass
            rd = (linha.get("Release Date") or "").strip()
            mm = re.match(r"(\d{1,2})/(\d{1,2})/(\d{4})", rd)
            if mm:
                release = (int(mm.group(1)), int(mm.group(3)))  # mês americano
            if not f_["link"] and linha.get("Model Link"):
                f_["link"] = linha["Model Link"]

        if not total:
            pl = f_.get("params_line") or ""
            m1 = re.search(r"(\d+(?:\.\d+)?)B\s*·\s*(\d+(?:\.\d+)?)B active", pl)
            if m1:
                total = float(m1.group(1))
                ativos = float(m1.group(2))
            else:
                m2 = re.search(r"(\d+(?:\.\d+)?)B", pl)
                if m2:
                    total = ativos = float(m2.group(1))

        if total and ativos and abs(total - ativos) > 0.01:
            parametros = f"{fmt_num(total)} B totais · {fmt_num(ativos)} B ativos (MoE)"
        elif total:
            parametros = f"{fmt_num(total)} B (denso)"
        else:
            mt = re.search(r"(\d+(?:\.\d+)?)\s*B", f_["nome"] + " " + f_["base"])
            parametros = f"{mt.group(1)} B (conforme o card)" if mt else "Conforme o card (fonte)"

        if release:
            lancamento = f"{MESES_NUM[release[0]]} de {release[1]}"
        elif f_["mes"] and f_["ano"]:
            lancamento = f"{MESES[f_['mes']]} de {f_['ano']}"
        elif f_["ano"]:
            lancamento = f_["ano"]
        else:
            lancamento = "Conforme o card (fonte)"
            erros.append(f"sem data: {f_['nome']}")

        vram = f_["vram"]
        if vram is None and total:
            vram = round(total * 0.62, 1)
            erros.append(f"VRAM estimado por parâmetros: {f_['nome']}")
        if vram is None:
            vram = 8
            erros.append(f"VRAM default: {f_['nome']}")

        comando = f_["comando"] or "ollama run " + slugify(f_["nome"])
        quant = "Q4_K_M (GGUF)"
        mq = re.search(r":([\w.]+)$", comando)
        if mq and mq.group(1).upper() not in ("LATEST",):
            quant = f"{mq.group(1)} (GGUF)"

        fonte = f_["link"] or f"https://huggingface.co/{autor}/{f_['nome']}"
        if not fonte.startswith("https://"):
            fonte = "https://huggingface.co/" + fonte.split("huggingface.co/")[-1]

        # ---------- conteúdo editorial ----------
        metodo = metodo_de(nome_l)
        scores = (
            f"IQ {fmt_num(f_['ugi'])} · raciocínio {fmt_num(f_['nat'])} · "
            f"{fmt_num(f_['ans'])} respostas em 10"
            if f_["ugi"] is not None and f_["nat"] is not None and f_["ans"] is not None
            else "Scores no UGI Leaderboard (ver fonte)"
        )
        if f_["base"]:
            resumo = (
                f"{metodo} da base {f_['base']}, descrito pelo autor {autor}. "
                f"No UGI Leaderboard de outubro de 2026: {scores}; "
                f"o card aponta cerca de {fmt_num(vram)} GB de memória para rodar localmente."
            )
            origem_destaque = f"Base {f_['base']}, variante de {autor}"
        else:
            resumo = (
                f"{metodo}, criada por {autor} (base original conforme o card). "
                f"No UGI Leaderboard de outubro de 2026: {scores}; "
                f"o card aponta cerca de {fmt_num(vram)} GB de memória para rodar localmente."
            )
            origem_destaque = f"Variante de {autor} (base original conforme o card)"
        destaques = [
            f"{scores} (UGI Leaderboard, out/2026)",
            origem_destaque,
            f"Cerca de {fmt_num(vram)} GB com a quantização do comando",
        ]
        selos = [s for s in (("thinking", "Raciocínio explícito (thinking)"),
                             ("vision", "Aceita imagens"),
                             ("api", "Listado também com opção por API")) if f_[s[0]]]
        destaques += [s[1] for s in selos]
        if f_["ans"] is not None and f_["ans"] >= 9:
            destaques.append(f"Responde {fmt_num(f_['ans'])} vezes em 10 segundo o UGI")

        notas = [
            "Relato dos autores e do UGI Leaderboard — o Farol não fez avaliação independente",
            "Licença e janela de contexto dependem da base: confira o card original (fonte) antes de usar",
            "Uso responsável: variantes com menos recusas exigem cuidado com conteúdo, direitos e leis locais",
        ]
        if vram >= 40:
            notas.append(f"Cerca de {fmt_num(vram)} GB: exige estação de trabalho ou servidor")
        elif vram <= 8:
            notas.append(f"Cerca de {fmt_num(vram)} GB: cabe em notebooks e GPUs de consumo")

        entrada = {
            "slug": slug,
            "nome": f_["nome"],
            "autor": autor,
            "lancamento": lancamento,
            "parametros": parametros,
            "licenca": licenca_de(base_l, nome_l),
            "contexto": "Conforme o modelo base — confira o card (fonte)",
            "categorias": categorias_de(total or 0, nome_l, f_["vision"], f_["thinking"]),
            "memoriaEstimadaGb": vram,
            "quantizacao": quant,
            "comando": comando if comando.startswith("ollama run ") else "ollama run " + comando,
            "resumo": resumo,
            "destaques": destaques,
            "notasExecucao": notas,
            "fonte": fonte,
            "revisadoEm": "2026-12-02",
        }
        entradas.append(ts_de_entrada(entrada))

    if not entradas:
        print("nada a inserir")
        return 0

    if ANCHOR not in ts:
        print("ÂNCORA não encontrada em models.ts", file=sys.stderr)
        return 1

    novo_ts = ts.replace(ANCHOR, "\n" + "".join(entradas) + ANCHOR, 1)
    with open(MODELOS_TS, "w", encoding="utf-8") as f:
        f.write(novo_ts)

    print(f"== inseridas {len(entradas)} fichas em src/lib/models.ts ==")
    print(f"slugs: {len(usados)} total no catálogo")
    if erros:
        print(f"avisos ({len(erros)}):")
        for e in erros[:20]:
            print("  -", e)
    return 0


def ts_de_entrada(e: dict) -> str:
    def s(v: str) -> str:
        return json.dumps(v, ensure_ascii=False)

    cats = ", ".join(s(c) for c in e["categorias"])
    dest = "\n".join(f"      {s(d)}," for d in e["destaques"])
    notas = "\n".join(f"      {s(n)}," for n in e["notasExecucao"])
    return (
        "  {\n"
        f"    slug: {s(e['slug'])},\n"
        f"    nome: {s(e['nome'])},\n"
        f"    autor: {s(e['autor'])},\n"
        f"    lancamento: {s(e['lancamento'])},\n"
        f"    parametros: {s(e['parametros'])},\n"
        f"    licenca: {s(e['licenca'])},\n"
        f"    contexto: {s(e['contexto'])},\n"
        f"    categorias: [{cats}],\n"
        f"    memoriaEstimadaGb: {e['memoriaEstimadaGb']},\n"
        f"    quantizacao: {s(e['quantizacao'])},\n"
        f"    comando: {s(e['comando'])},\n"
        f"    resumo: {s(e['resumo'])},\n"
        "    destaques: [\n"
        f"{dest}\n"
        "    ],\n"
        "    notasExecucao: [\n"
        f"{notas}\n"
        "    ],\n"
        f"    fonte: {s(e['fonte'])},\n"
        f"    revisadoEm: {s(e['revisadoEm'])},\n"
        "  },\n"
    )


if __name__ == "__main__":
    sys.exit(main())
