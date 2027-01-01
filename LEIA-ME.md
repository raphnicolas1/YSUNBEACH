# Ysunbeach: redesign

Protótipo navegável da nova identidade. A loja no ar não foi alterada.

## Como abrir

```
node gerador/servir.mjs
```

Depois acesse http://localhost:4820. Para mudar textos ou produtos, edite a pasta `gerador/` e rode `node gerador/gerar.mjs`.

| Pasta | O que tem |
|---|---|
| `site/` | Páginas prontas: início, catálogo e 21 produtos |
| `site/assets/img/` | Logo em vetor (`logo-completa.svg`, `logo-nome.svg`, `simbolo.svg`) e fotos |
| `gerador/` | Dados dos produtos e modelos das páginas |
| `referencies/` | Logo original |

## Identidade

**Ideia:** o verão de Belém vai pelo correio. Cada produto é um selo, e o preço é o valor do selo. Nasceu do post "Sol e Mar, from Belém" do Instagram da marca.

| Cor | Código | Uso |
|---|---|---|
| Mar | `#0F76BC` | Azul da logo, títulos e blocos |
| Fundo | `#07365E` | Textos e rodapé |
| Céu | `#C5EBFF` | Cabeçalho e fundos |
| Espuma | `#F3FBFF` | Fundo das páginas |
| Sol | `#FFC928` | Só o sol e os botões de ação |
| Carimbo | `#DB3A22` | Carimbo postal |

**Letras:** Bevan nos títulos e preços, Figtree nos textos, Mansalva só no cartão-postal. Todas gratuitas.

## Como vai para a Nuvemshop

O tema atual (Morelia) é antigo, e a Nuvemshop não abre mais o código dele. O caminho oficial é o tema Ipanema:

1. No painel, em **Loja online > Layout**, clicar em **Testar o novo editor** e criar o rascunho. A loja no ar não muda.
2. Ter um plano com **acesso ao código-fonte** (Impulso ou superior, conforme a página de planos em 01/01/2027).
3. Instalar a ferramenta oficial (`npm install -g @tiendanube/cli`, pede Node 24.15 ou mais novo) e entrar na loja com `nuvemshop auth login`.
4. Liberar o código do rascunho (`nuvemshop theme fork`). Depois disso, as atualizações do Ipanema deixam de ser automáticas.
5. Transformar cada seção de `gerador/gerar.mjs` em uma section do tema, ligada aos produtos, ao estoque e ao carrinho reais.
6. Revisar na pré-visualização e só então publicar. O tema anterior continua salvo para voltar atrás.

Sacola, busca, cadastro de e-mail e finalizar compra são demonstração no protótipo. Na loja, quem cuida disso é a Nuvemshop.

## Conferir no cadastro dos produtos

- **Vestido longo com fenda:** as fotos são do rosa, mas a unidade em estoque é branca.
- **Vestido Lateral Rubi:** a foto principal da loja é lilás, e o estoque tem branco e bordô.
- **Saia Babadinho marrom:** está como "34/30". Usei 34 a 40, como na descrição.
- **Biquíni Verônica:** a variação diz 34/36 e a descrição diz 36/38. Usei 34 a 36.
- **Vestido Mari:** a variação diz 36/42 e a descrição diz 38 ao 42. Usei 36 a 42.
- **Prazo de troca:** uma página conta 7 dias após o recebimento, e as perguntas frequentes contam a partir da compra. Usei após o recebimento.
- **Cor e tamanho** estão juntos em um campo só. Separar em duas variações ("Cor" e "Tamanho") deixa o filtro por número mais confiável.

## Branches

| Branch | Para quê |
|---|---|
| `main` | O que a cliente vê. A Vercel publica daqui |
| `desenvolvimento` | Onde mexemos. A Vercel gera um link de prévia próprio |

Fluxo: alterar em `desenvolvimento`, conferir a prévia e só então juntar em `main`.
