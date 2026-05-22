/*
========================================================
COMENTÁRIO SOBRE O CÓDIGO / COMO FOI FEITO (tive que ler toda a documentação em casa KAKAKAK)
========================================================

bom, nesse projeto eu tentei deixar o site o mais parecido possível
com o original da Wanderland usando praticamente tudo q foi visto nas aulas.

a maior parte do layout foi feita usando FLEXBOX pq facilita MUITO
na hora de alinhar as coisas na horizontal e vertical.
isso foi usado no header, navbar, cards, footer, newsletter e etc.

tbm usei bastante POSITION ABSOLUTE e RELATIVE
principalmente na topbar, dropdown e search box,
pq precisava deixar elementos “flutuando” por cima do fundo.

os hover effects e animações foram feitos usando TRANSITION +
TRANSFORM.
exemplo:
- zoom nas imagens dos cards
- botão levantando no hover
- dropdown aparecendo suavemente
- inputs ganhando efeito quando clicados

pra responsividade foi usado MEDIA QUERY,
fazendo o layout mudar quando a tela fica menor.
nos celulares os cards viram coluna,
o menu quebra linha,
as imagens diminuem
e os elementos ficam centralizados.

a parte das imagens foi feita usando OBJECT-FIT: COVER
pra imagem não distorcer e continuar bonita mesmo mudando tamanho.

os formulários usam INPUT + BUTTON estilizados no CSS,
com :focus pra dar aquele efeito quando clica no input.

tbm organizei o css em arquivos separados
(tipo base, layout, components e home)
pra deixar mais fácil de mexer depois e não virar bagunça.

algumas coisas reutilizáveis foram colocadas no components.css,
tipo:
- botões
- dropdown
- cards
- search
- footer
- navbar

já as coisas exclusivas da home ficaram no home.css.

o reset.css foi usado pra zerar estilos padrões do navegador
e evitar diferença visual entre navegadores.

praticamente tudo foi feito usando:
- display flex
- gap
- width responsiva
- transition
- transform
- hover
- media query
- position
- box-shadow
- object-fit

e em alguns lugares usei overflow hidden
pra esconder partes da animação quando a imagem aumenta no hover.

*/