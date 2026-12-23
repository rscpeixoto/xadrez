# Professor de Xadrez

Aplicativo web que ensina xadrez a crianças e adultos: 39 aulas, 1.907 desafios, partidas, campeonatos, mapa das civilizações e partidas por link. Funciona no celular, tablet e computador, inclusive sem internet.

- Os dados ficam só no aparelho (`localStorage`, chave `profxadrez.dados`). Backup em Eu.
- **Ao atualizar:** mude `VERSAO` em `sw.js` e em `js/base.js`. Nunca remova campos antigos dos dados; acrescente passos em `migra()`.

Créditos: problemas do banco aberto do Lichess (CC0); mapa Natural Earth (domínio público); fontes com licença SIL OFL. Motor, peças, mascotes e cenários são próprios deste projeto.
