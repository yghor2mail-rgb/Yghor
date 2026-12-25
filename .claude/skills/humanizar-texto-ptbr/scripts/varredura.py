#!/usr/bin/env python3
"""Aponta sinais de texto de IA em português e compara dados entre duas versões.

  varredura.py texto.txt                      (ou "-" para ler da entrada padrão)
  varredura.py --comparar original.txt final.txt

Os resultados são suspeitas para revisão humana, não prova de autoria.
"""
import re
import sys
from collections import Counter

SINAIS = {
    "Resto de chatbot": [
        r"oaicite|oai_citation|contentReference|turn\d+search\d+|attributableIndex",
        r"\[cite:[^\]]*\]|\[span_\d+\]|grok_card|grok_render\w*", r"【[^】]*】",
        r"\[(?:attached_file|web):\d+\]|ppl-ai-file-upload|:::\s*writing",
        r"utm_source=(?:chatgpt\.com|openai|copilot\.com)|referrer=grok\.com",
        r"^\s*(?:claro|certamente|com certeza)\s*!", r"\baqui está\b", r"espero que (?:isso|isto|ajude)",
        r"gostaria que eu\b", r"você tem toda a razão", r"modelo de linguagem",
        r"última atualização de (?:conhecimento|treinamento)", r"mensagem [oa]s? encontre bem",
        r"com base nas informações (?:disponíveis|fornecidas)",
    ],
    "Campo por preencher": [r"\[(?:nome|seu|sua|data|valor|insira|inserir|descreva|título|endereço|telefone|empresa|cliente)\b[^\]]*\](?!\()",
                            r"\bXX+/XX+(?:/XX+)?\b"],
    "Importância inflada": [
        r"\b(?:papel|momento|marco|passo|pilar) (?:crucial|decisiv\w+|vital|significativ\w+|fundamental|essencial|important\w+)",
        r"legado duradouro|marca indelével|ponto de virada|profundamente enraizad\w+|cenário em (?:constante )?evolução",
        r"tendências? mais ampl\w+|é um testemunho|representa um marco"],
    "Gerúndio de análise": [r",\s+(?:\w+\s)?(?:destacando|sublinhando|enfatizando|garantindo|assegurando|refletindo|simbolizando|contribuindo|"
                            r"fomentando|cultivando|aprimorando|reforçando|consolidando|evidenciando|demonstrando|proporcionando|promovendo)\b"],
    "Tom de anúncio": [r"\bvibrantes?\b|\binovador\w*|\brenomad\w+|\baninhad\w+|no coração d\w+|de tirar o fôlego|gama diversificada|"
                       r"compromisso com|experiência única|\bexcelência\b|\bsofisticaç\w+|\bexclusiv\w+"],
    "Autoridade vaga": [r"\b(?:especialistas|estudos|pesquisadores|críticos|relatórios do setor|pesquisas)\s+(?:do setor\s+)?"
                        r"(?:afirmam|apontam|mostram|indicam|argumentam|destacam|comprovam)"],
    "Relação vaga": [r"em conexão com|em associação com|\bassociad\w+ a[os]?\b"],
    "Desafios e futuro": [r"apesar d\w+ (?:\w+ )?desafios|perspectivas futuras|enfrenta (?:vários |diversos )?desafios|futuro promissor"],
    "Vocabulário de IA": [r"\bcruciais\b|\bcrucial\b|\brobust\w+|\baprimor\w+|\bfoment\w+|\bmeticulos\w+|\bintrincad\w+|\btapeçaria\b|"
                          r"\bangari\w+|\bsublinh\w+|\bvalios\w+|\bdestac(?:a|am|ar|ou)\b|\bdecisiv\w+|\balinha-se\b|\baprofundad\w+"],
    "Fuga de é/tem": [r"\b(?:serve|servem|atua|funciona|configura-se|ergue-se|posiciona-se|consolida-se) como\b|\bostent\w+|\bconta com\b"],
    "Paralelismo negativo": [r"\bnão (?:é |são |se trata )?(?:apenas|só|somente|simplesmente)\b", r"\bmais (?:do )?que (?:uma?|\w+r)\b[^.\n]{0,60},",
                             r"\bem vez de (?:simplesmente|apenas)\b"],
    "Muleta": [r"vale (?:ressaltar|destacar|lembrar)|cabe (?:salientar|ressaltar)|é importante (?:observar|lembrar|ressaltar|destacar)|"
               r"nesse (?:sentido|contexto)|em (?:resumo|conclusão|suma)\b|de modo geral"],
    "Markdown visível": [r"\*\*[^*\n]+\*\*", r"^\s*#{1,6}\s", r"^\s*(?:---+|\*\*\*+)\s*$"],
    "Travessão": [r"\s—\s|\w—\w|\s–\s"],
    "Emoji": [r"[\U0001F300-\U0001FAFF\u2600-\u27BF]"],
}


def ler(caminho):
    if caminho == "-":
        return sys.stdin.read()
    with open(caminho, encoding="utf-8-sig") as f:
        return f.read()


def varrer(texto):
    linhas, total = texto.splitlines(), 0
    for nome, padroes in SINAIS.items():
        achados = [(n, m.group(0).strip()) for n, linha in enumerate(linhas, 1)
                   for p in padroes for m in re.finditer(p, linha, re.I)]
        if achados:
            total += len(achados)
            print(f"{nome} ({len(achados)})")
            for n, trecho in achados[:12]:
                print(f"  linha {n}: {trecho}")
            if len(achados) > 12:
                print(f"  ... e mais {len(achados) - 12}")
    palavras = len(re.findall(r"\w+", texto))
    print(f"\n{total} ocorrência(s) em {palavras} palavras. Sinal isolado não prova nada; avalie o conjunto.")


def dados(texto):
    limpo = re.sub(r"【[^】]*】|\[cite:[^\]]*\]|:?contentReference\S*|(?:cite)?turn\d+search\d+|\[(?:web|attached_file|oaicite):\d+\]", " ", texto)
    links = [re.sub(r"[?&](?:utm_source|referrer)=[^&\s)\]]*", "", u).rstrip(".,;)") for u in re.findall(r"https?://[^\s\"<>)\]]+", limpo)]
    sem_links = re.sub(r"https?://\S+", " ", limpo)
    return {
        "Números, datas e valores": Counter(re.findall(r"\d+(?:[.,/:]\d+)*", sem_links)),
        "Citações entre aspas": Counter(a or b for a, b in re.findall(r'"([^"\n]+)"|“([^”\n]+)”', sem_links)),
        "Links": Counter(links),
        "E-mails": Counter(re.findall(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", sem_links)),
        "Siglas": Counter(set(re.findall(r"\b[A-ZÁÉÍÓÚÇ]{2,}\b", sem_links))),
    }


def comparar(original, final):
    a, b, difere = dados(original), dados(final), False
    for nome in a:
        for rotulo, dif in (("sumiu", a[nome] - b[nome]), ("apareceu", b[nome] - a[nome])):
            for item, n in dif.items():
                difere = True
                print(f"{nome}: {rotulo} {item!r}" + (f" ({n}x)" if n > 1 else ""))
    print("\nConfira cada diferença." if difere else "Nenhuma diferença em números, citações, links, e-mails e siglas.")
    print("Nomes, condições e grau de certeza não são comparados pelo script: confira na leitura.")


if __name__ == "__main__":
    args = sys.argv[1:]
    if len(args) == 3 and args[0] == "--comparar":
        comparar(ler(args[1]), ler(args[2]))
    elif len(args) == 1 and args[0] not in ("-h", "--help"):
        varrer(ler(args[0]))
    else:
        print(__doc__)
        sys.exit(0 if args[:1] in (["-h"], ["--help"]) else 2)
