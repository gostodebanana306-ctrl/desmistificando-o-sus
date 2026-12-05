# Pra onde eu vou? (roteiro das perguntas do site)

> **STATUS: RASCUNHO — pendente de revisão dos autores.**
> Este arquivo é o roteiro da tela "Pra onde eu vou?" do site. O texto saiu de `cartilha.md`. Os números de `(Fonte: N)` são os mesmos das Referências da cartilha.
>
> **Como funciona:** as perguntas aparecem uma por tela, na ordem deste arquivo. Quem responde **Sim** vai para o resultado de `Se sim:`. Quem responde **Não** vai para a próxima pergunta. Na última pergunta, `Se não:` diz qual resultado mostrar.
>
> **Como editar:**
> - Cada pergunta começa com `### ` e um nome curto, sem espaços (ex.: `### peito`).
> - `Tipo: alerta` deixa a tela vermelha, para sinais de emergência. Sem `Tipo:`, a tela é normal. Pergunta de alerta sem `Se sim:` leva ao resultado `samu`.
> - `Curta:` é a pergunta em poucas palavras. Aparece no resultado, na lista "Suas respostas".
> - Linhas que começam com `- ` aparecem como lista na tela.
> - Cada resultado começa com `### ` e o nome usado em `Se sim:` ou `Se não:`.
> - `Porta:` escolhe o desenho e a cor do resultado: `samu`, `upa` ou `ubs`.
> - Dentro de um resultado, cada `#### ` abre um bloco (ex.: "O que levar").
> - Depois de editar, rode `python3 site/build.py`. Ele avisa se algum nome estiver errado.

## Perguntas

### peito
Tipo: alerta
Pergunta: Há dor forte no peito, que começou de repente?
Curta: Dor forte no peito
Fonte: 12

### ar
Tipo: alerta
Pergunta: Há falta de ar forte?
Curta: Falta de ar forte
Fonte: 12, 13

### avc
Tipo: alerta
Pergunta: Apareceu algum destes sinais de AVC (derrame)?
Curta: Sinais de AVC (derrame)
- Boca torta
- Fraqueza ou formigamento de um lado do corpo
- Fala enrolada ou dificuldade de entender
- Mudança na visão
- Tontura ou falta de equilíbrio
- Confusão
- Dor de cabeça forte, que começou de repente
Fonte: 12, 15

### grave
Tipo: alerta
Pergunta: Aconteceu alguma destas situações?
Curta: Convulsão, acidente ou outra situação grave
- Convulsão (a pessoa se debate sem controle)
- Desmaio, ou pessoa que não acorda [REVISAR]
- Sangramento que não para [REVISAR]
- Queimadura grave
- Acidente com vítimas, afogamento, choque elétrico, desabamento ou ferimento por arma
- Envenenamento ou intoxicação
- Parto com risco para a mãe ou o bebê
- Tentativa de suicídio
- Bebê ou criança com dificuldade para respirar, muito mole ou que não acorda [REVISAR]
Fonte: 12
Se sim: samu

### rapido
Pergunta: O problema precisa de atendimento rápido? Por exemplo:
Curta: Precisa de atendimento rápido
- Febre acima de 39 °C
- Corte com pouco sangue, que pode precisar de ponto
- Suspeita de fratura (osso quebrado)
- Queda com torção e dor forte
- Cólica de rim
- Vômito que não para
Fonte: 13
Se sim: upa

### especialista
Pergunta: Você quer passar com um médico especialista ou fazer um exame especial?
Curta: Quer especialista ou exame especial
- Por exemplo: cardiologista (coração), ortopedista (ossos), oftalmologista (olhos)
- Ou exames como ultrassom, tomografia ou endoscopia
Se sim: encaminhamento

### rotina
Pergunta: É uma destas situações?
Curta: Vacina, receita, sintoma leve ou rotina
- Vacina
- Pré-natal (consultas da gravidez)
- Pressão alta ou diabetes
- Renovar receita de remédio que você já usa
- Sintoma leve: gripe, resfriado, febre baixa, dor de garganta, dor leve
- Consulta ou exame de rotina
Fonte: 4, 12
Se sim: ubs
Se não: duvida

## Resultados

### samu
Porta: samu
Título: Ligue 192 agora
Resumo: Isso pode ser uma emergência. Não espere melhorar. O SAMU é a ambulância do SUS. (Fonte: 12)
Botão: 192

#### Como funciona
- A ligação é grátis, de telefone fixo ou celular. (Fonte: 12)
- Funciona 24 horas por dia, 7 dias por semana. (Fonte: 12)
- Um médico atende pelo telefone. Ele orienta você e, se for preciso, manda a ambulância. (Fonte: 12)

#### Ao ligar, diga
- O que aconteceu.
- O endereço, com um ponto de referência.
- Um telefone de contato.
[REVISAR]

#### Em acidente
- Conte quantas vítimas há, se estão acordadas e se alguém está preso nas ferragens. (Fonte: 12)
- Não dê água ao acidentado. (Fonte: 12)
- Em acidente de moto, não tire o capacete. (Fonte: 12)

#### No AVC
- Cada minuto conta. Anote o horário em que os sinais começaram. (Fonte: 15)

#### Se a vontade é de tirar a própria vida
- Ligue 192 ou 188 (CVV). A ligação para o CVV é grátis e funciona 24 horas, com sigilo. (Fonte: 16)

### upa
Porta: upa
Título: Vá a uma UPA 24h
Resumo: Seu caso precisa de atendimento rápido. A UPA fica aberta 24 horas, todos os dias. (Fonte: 13)

#### O que a UPA faz
- Atende casos que precisam de atendimento rápido, como febre alta, corte, suspeita de fratura e vômito que não para. (Fonte: 13)
- Faz o primeiro atendimento. Se você precisar ser internado, encaminha para o hospital. (Fonte: 13)

#### Quem é atendido primeiro
- Não é por ordem de chegada. Quem está mais grave é atendido primeiro. Isso se chama classificação de risco. (Fonte: 14) [REVISAR]

#### O que levar
- Documento com foto, CPF e Cartão SUS, se tiver. [REVISAR]

#### Horário
- 24 horas, todos os dias. (Fonte: 13)

#### Onde fica
- UPAs em Vitória: {{contato:upas-vitoria}}

#### Se piorar
- Se aparecer um sinal de alerta, ligue 192.

### encaminhamento
Porta: ubs
Título: Comece pelo postinho (UBS)
Resumo: No SUS, você não marca o especialista direto. O médico do postinho avalia seu caso e, se precisar, faz o encaminhamento. (Fonte: 8)

#### Como funciona
- Você vai ao postinho. O médico ou enfermeiro avalia seu caso.
- Se precisar, você recebe um encaminhamento, que explica por que você precisa do especialista. (Fonte: 8)
- Seu pedido entra na fila da regulação. A regulação é o setor que organiza essa fila. Quem está mais grave é chamado primeiro. (Fonte: 8, 10)
- Você é avisado da data. [REVISAR: como Vitória avisa o paciente]
- Depois da consulta, volte ao postinho. A equipe continua cuidando de você. (Fonte: 4)

#### Dica
- Mudou de telefone ou de endereço? Avise o postinho. Assim você não perde o aviso da consulta.

#### O que levar
- Documento com foto, CPF e Cartão SUS, se tiver. [REVISAR]

#### Dúvidas sobre consulta marcada
- {{contato:consulta-marcada}}

### ubs
Porta: ubs
Título: Vá ao postinho (UBS)
Resumo: O postinho é a principal porta de entrada do SUS. Ele resolve a maior parte dos problemas de saúde. (Fonte: 4)

#### O que o postinho faz
- Consultas, exames e vacinas. (Fonte: 4)
- Acompanha pressão alta e diabetes. (Fonte: 3, 6)
- Pré-natal, as consultas da gravidez. (Fonte: 6) [REVISAR]
- Cuida de sintomas leves, como gripe, febre baixa e dor de garganta. (Fonte: 12)
- Se precisar, encaminha para o especialista. (Fonte: 8)

#### O que levar
- Documento com foto, CPF e Cartão SUS, se tiver. [REVISAR]

#### Horário
- [REVISAR: horário das UBS de Vitória]

#### Onde fica
- Procure a UBS mais perto da sua casa. [REVISAR: confirmar regra de território em Vitória]
- Para achar sua UBS: {{contato:achar-ubs}}

#### Se piorar
- Se aparecer um sinal de alerta, ligue 192.

### duvida
Porta: ubs
Título: Comece pelo postinho (UBS)
Resumo: Na maioria das vezes, o caminho começa no postinho. Ele avalia seu caso e, se for preciso, encaminha para outro serviço. (Fonte: 4, 8)

#### O que levar
- Documento com foto, CPF e Cartão SUS, se tiver. [REVISAR]

#### Onde fica
- Procure a UBS mais perto da sua casa. [REVISAR: confirmar regra de território em Vitória]
- Para achar sua UBS: {{contato:achar-ubs}}

#### Se piorar
- Se aparecer um sinal de alerta, ligue 192.
