# Joyce Godoy Sai · Psicóloga clínica

Página de apresentação de uma psicóloga de Itupeva/SP: atendimento para adultos e casais, presencial ou por videochamada.

**Ver no ar:** https://emanon2u.github.io/site-joyce-godoy-sai/

> Prévia em aprovação. Os buscadores estão bloqueados até a versão final.

## O que tem

- Layout próprio para celular e computador, testado de 320 a 1440 px
- Temas, formação e dúvidas que abrem no clique, com animação suave
- Divisões orgânicas entre as seções e ilustrações botânicas
- Botão de WhatsApp que aparece no topo só quando os outros saem da tela
- Aviso de recesso que some sozinho na data marcada
- Respeito à opção de reduzir movimento do sistema

## Tecnologia

HTML, CSS e JavaScript puros, sem dependências nem etapa de build. Fontes Inter e Marcellus pelo Google Fonts.

```
index.html       conteúdo
css/estilo.css   aparência
js/main.js       interações
img/             imagens e ícones
```

Para ver no computador, abra o `index.html`.

## Manutenção

| Mudança | Onde |
|---|---|
| Foto do consultório | a atual é ilustrativa, gerada por IA: trocar `img/consultorio.webp` e apagar o `figcaption` |
| Logo e ícone da aba | `img/marca-*.svg`, `img/favicon.svg`, `img/favicon-32.png`, `img/icone-180.png` |
| Buscadores | `sitemap.xml`, `robots.txt`, `llms.txt`, canônica e dados estruturados no `index.html`. O `robots.txt` só vale quando o site tiver domínio próprio |
| Prévia do link | `img/previa.jpg` (1200×630) e as linhas `og:` do `index.html` |
| Próximo recesso | texto e `data-fim` no `index.html` |
| Material "Metas e Reflexões" | endereço do botão "Baixar o material" |
| Liberar para os buscadores | apagar a linha `<meta name="robots">` do `index.html` |

## Direitos

Textos, fotografias e identidade pertencem aos seus donos. As ilustrações são licenciadas para este site. Nada aqui pode ser reutilizado sem autorização.
