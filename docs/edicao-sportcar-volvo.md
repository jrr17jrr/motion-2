# Sport Car — Volvo

Composition `SportCarVolvo` (1080×1920, 60 FPS, 2234 frames / 37,23 s = 2102 da pré-edição + 132 da logo).
Render: `npm run render:sportcar-volvo` → `out/SportCar_Volvo_Final.mp4`. Validação: `scripts/verify-sportcar.py volvo`.
Fonte: `video/Préediçãovolvo.mov` (HEVC HDR/HLG, 60/30 fps mistos; nunca modificada, não versionada).

## Padrão Sport Car

`src/compositions/SportCar.tsx` é o acabamento comum (tipografia, dourado, legendas, transições, encerramento).
Cada vídeo é só um objeto `Edit`: `comoChegar` em `src/sportcar/timeline.ts`, `volvo` em `src/sportcar/volvo.ts`.

Para um vídeo novo:
1. Gerar a cópia SDR e o `voice48k.wav` (comandos em `edicao-sportcar-como-chegar.md`), numa pasta `video/sportcar-<nome>-work/`.
2. Criar o `Edit` com cortes, cards e pushes, e registrar a composition em `src/Root.tsx`.
3. Adicionar os eventos em `scripts/mix-sportcar.py` e rodar `python scripts/mix-sportcar.py <nome>`. Ajustar `VOICE_GAIN` para cerca de −16,6 LUFS.
4. Renderizar e validar.

Não usar `Infinity` no `Edit`: as props passam por JSON e o valor se perde.

## Decisões deste vídeo

- Cortes reais: 400, 604, 716, 938, 1139, 1283, 1529 e 1675. O fade pelo preto no frame 1345 é da pré-edição e foi mantido.
- A narração diz apenas "Volvo": modelo, preço e condições não são citados e não foram acrescentados.
- Voz com +6,5 dB de ganho fixo; os efeitos têm os mesmos sons e níveis do vídeo anterior.
