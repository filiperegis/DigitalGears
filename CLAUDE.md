# DigitalGears

App de engrenagens em 3D para uma criança montar máquinas (Vite, React 19, Three.js, PWA).
Arquitetura, cinemática e tabela de gestos: [README.md](README.md). Código, comentários e
textos de tela em português; todo texto visível fica em `src/i18n/pt.ts`.

## O aparelho que importa

O uso principal é um **iPad Mini (A17 Pro) no dedo**; o computador é secundário. Isso significa:

- **Densidade de tela 2.** Teste sempre com `deviceScaleFactor: 2`. O pior bug que o projeto já
  teve (canvas com o dobro do tamanho, cena no canto da tela) era invisível em densidade 1.
- **Área útil de cerca de 1133×690 no Safari deitado.** Falta altura, sobra largura: controles
  ficam nas laterais e nada permanente deve cobrir a mesa.
- **Alvos de toque de 44 px ou mais**, sem depender de hover.
- Ferramentas agem quando o dedo **levanta**, nunca quando encosta: o primeiro dedo de uma pinça
  pode cair em cima de uma peça.

## Regras que sustentam o código

- `src/model/` não importa Three.js.
- Peças são sólidas: toda posição passa por `isPlacementValid` e toda correia ou corrente por `tryLink`
  (`src/model/placement.ts`). Mudou o tamanho visível de uma peça? Mude também o raio que a
  colisão usa (`wheelRim`, `POST_RADIUS`).
- O toque usa formas invisíveis (`touchShape`), não as malhas, porque as rodas são vazadas.
- Geometria nova que se repete entre peças vai para o cache de `GearGeometry.ts`.
- Ângulo é função de `driverAngle`; nunca integrar rotação por peça. A cremalheira também: a
  `position` dela muda sozinha enquanto a máquina anda, então não guarde cópias. Para mexer nela
  use `movePart`.
- Quem gira a manivela passa por `withinTravel` (`Workshop.ts`): com cremalheira, o curso é finito.
- Quem move a câmera é só o `CameraRig`. Controle novo encostado na borda da tela precisa do
  atributo `data-borda` (ver `src/ui/useInsets.ts`), senão a mesa fica centralizada atrás dele.
- Durante o arrasto as views são movidas, não refeitas. Se a aparência de uma peça passar a
  depender de um dado novo, inclua-o em `signatureOf` (`PartViews.ts`).
- Tema (`src/scene/themes/`): superfície em y = 0; nada acima dela sobre a mesa, e nas laterais só
  nos cantos, porque a cremalheira passa da borda. O relevo perto da mesa fica abaixo da linha da
  câmera mais baixa. Material do cenário é o `matte` de `kit.ts`; o das peças pesa demais na tela cheia.
- Castelo (`castelo.ts`, `vale.ts`, `fosso.ts`): cenário com foto usa `Files` e `ready`, senão pisca vazio
  ao trocar de tema. As sombras do vale estão na foto e seguem o sol de `SceneManager`: não mova o sol.
  O crédito ao swisstopo em `temas.creditos` é obrigação da licença. Muro ou torre mudou de tamanho?
  O reflexo na água é calculado a partir de `moat({ wall, tower, … })`.
- Fundo do mar (`mar.ts`, `agua.ts`, `recife.ts`, `peixes.ts`): material novo do cenário sai de
  `Water.material`, que já traz luz das ondas, sombra e névoa. A sombra é assada uma vez com o sol de
  `SceneManager`; o que se move não entra nela. Recife e peixes ficam abaixo de y = -1,5.
- Visitantes (`visitantes.ts`; Espaço, Mar e Castelo) são a exceção que passa sobre a mesa: pequenos,
  raros e sem aviso na tela. Não aumente a frequência nem anuncie; a graça é a pessoa esquecer deles.
  A tropa romana passa ao lado do castelo e nunca o invade.
- Máquina pronta (`src/sets/sets.ts`): número citado na pergunta ou resposta precisa de teste. Um
  8▸24 encostado num 24▸8 no mesmo andar trava, porque os dois pares de rodas se tocam.
- Mudou o formato de `SavedBuild`? Há máquinas salvas no iPad: mantenha a leitura do antigo.

## Verificar e publicar

- `npm test` e `npm run build`. Dentro do OneDrive o `tsc` leva minutos; num clone fora dele,
  segundos.
- Em dev, `window.__dg` expõe `{ workshop, lessons, free }` para dirigir o app em testes de navegador.
- `npm run deploy` publica `dist/` na branch `gh-pages`: https://filiperegis.github.io/DigitalGears/
