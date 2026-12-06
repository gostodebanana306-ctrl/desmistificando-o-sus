# Pra onde eu vou? (roteiro das perguntas do site)

> **STATUS: RASCUNHO — pendente de revisão dos autores.**
> Este arquivo é o roteiro da tela "Pra onde eu vou?" do site. O texto saiu de `cartilha.md`. Os números de `(Fonte: N)` são os mesmos das Referências da cartilha.
> **Por que cada pergunta é assim:** veja `FUNDAMENTACAO.md`, que mostra, para cada pergunta e cada resultado, em quais protocolos e diretrizes oficiais ele se baseia.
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
> - Opcionais num resultado: `Rótulo:` troca o "Sua porta é" de cima do título; `Placa:` troca o nome escrito no prédio; `Mapa: não` tira o botão "Ver no mapa o mais perto".
> - Dentro de um resultado, cada `#### ` abre um bloco (ex.: "O que levar").
> - Depois de editar, rode `python3 site/build.py`. Ele avisa se algum nome estiver errado.

## Perguntas

### peito
Tipo: alerta
Pergunta: Há dor, aperto ou peso no peito, que começou de repente?
Curta: Dor ou aperto no peito
- A dor pode ir para as costas, o rosto ou o braço.
- Pode vir com suor frio, palidez, falta de ar ou sensação de desmaio.
- Em idosos e em quem tem diabetes, o infarto pode aparecer só como falta de ar ou um mal-estar de repente.
Fonte: 12, 21, 28

### ar
Tipo: alerta
Pergunta: Há falta de ar forte ou engasgo?
Curta: Falta de ar forte ou engasgo
- A pessoa não consegue falar uma frase inteira.
- Os lábios ou as pontas dos dedos ficam roxos.
- No engasgo, a pessoa não consegue falar e fica roxa.
Fonte: 12, 29

### avc
Tipo: alerta
Pergunta: Apareceu de repente algum destes sinais de AVC (derrame)?
Curta: Sinais de AVC (derrame)
- Boca torta
- Fraqueza ou formigamento de um lado do corpo (rosto, braço ou perna)
- Fala enrolada ou dificuldade de entender o que os outros dizem
- Mudança na visão, em um olho ou nos dois
- Tontura, falta de equilíbrio ou dificuldade para andar
- Confusão: a pessoa fica perdida ou fala coisas sem sentido
- Dor de cabeça muito forte, de repente, sem motivo
Fonte: 12, 15, 27

### grave
Tipo: alerta
Pergunta: Aconteceu alguma destas situações?
Curta: Convulsão, acidente ou outra situação grave
- Convulsão (a pessoa se debate sem controle)
- Desmaio, ou pessoa que não acorda
- Sangramento forte que não para [REVISAR]
- Queimadura grave
- Acidente com vítimas, afogamento, choque elétrico, desabamento ou ferimento por arma
- Envenenamento ou intoxicação
- Violência ou maus-tratos
- Parto com risco para a mãe ou o bebê
- Tentativa de suicídio
Fonte: 12, 22
Se sim: samu

### gestante
Pergunta: É uma gestante (mulher grávida) com algum destes sinais?
Curta: Gestante com sinal de alerta
- Sangramento pela vagina
- Dor forte na barriga, ou que não passa
- Pressão mais alta que o normal, ou acima de 14 por 9
- Febre (37,8 °C ou mais)
- Dor de cabeça forte, ou que não melhora
- Mudança na visão: vista embaçada, pontos brilhantes ou perda da visão
- Dor forte no estômago
- Dor ou ardência ao urinar
- Inchaço que aparece de repente no rosto, nas mãos ou nas pernas
- O bebê mexe menos, ou parou de mexer
- Manchas vermelhas na pele ou olhos vermelhos
- Mal-estar forte ou sensação de que algo não está bem
Fonte: 25
Se sim: gestante

### crianca
Pergunta: É uma criança com algum destes sinais de perigo?
Curta: Criança com sinal de perigo
- Dificuldade para respirar ou respiração rápida
- Não consegue mamar ou beber líquidos
- Vomita tudo o que come e bebe
- Muito sonolenta, com dificuldade para acordar
- Muito molinha, se mexe menos que o normal
- Convulsão (tremores ou ataque) ou perda da consciência
- Manchas vermelhas ou roxas na pele
- Pele murcha, com pouca elasticidade
- Bebê com menos de 2 meses com febre (37,5 °C ou mais) ou com o corpo frio (35,5 °C ou menos)
- Bebê com menos de 2 meses com pus no ouvido, urina escura ou fezes com sangue
Fonte: 26
Se sim: crianca

### dengue
Pergunta: É dengue, ou pode ser dengue, e apareceu algum destes sinais?
Curta: Dengue com sinal de alarme
- Dor forte na barriga
- Vômitos frequentes
- Tontura ou sensação de desmaio
- Dificuldade para respirar
- Sangramento no nariz, na gengiva ou nas fezes
- Muito cansaço ou irritação
Fonte: 23, 24
Se sim: dengue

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
- Problema que precisa de cuidado, mas não é urgente: ardência ao urinar, tosse sem falta de ar, dor leve nas costas
- Consulta ou exame de rotina
Fonte: 4, 12, 22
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

#### Ao ligar
- Conte o que aconteceu e diga onde você está. (Fonte: 12)
- A equipe vai fazer perguntas sobre a pessoa e o lugar. Responda com calma. (Fonte: 12, 29)
- Siga as orientações do médico do SAMU. (Fonte: 12)

#### No Espírito Santo
- Também dá para chamar o SAMU pelo aplicativo 192 Fácil. Ele manda a sua localização pelo GPS. É grátis, para Android e iPhone. (Fonte: 29)

#### Em acidente
- Conte quantas vítimas há, se estão acordadas e se alguém está preso nas ferragens. (Fonte: 12)
- Não dê água ao acidentado. (Fonte: 12)
- Em acidente de moto, não toque na vítima e não tire o capacete. (Fonte: 12)
- Sinalize a rua com galhos ou com o triângulo do carro. (Fonte: 12)

#### No AVC
- Cada minuto conta. Anote o horário em que os sinais começaram. (Fonte: 15)
- Se a pessoa acordou com os sinais, anote a última hora em que ela estava bem. (Fonte: 27)

#### Se a vontade é de tirar a própria vida
- Ligue 192 ou 188 (CVV). A ligação para o CVV é grátis e funciona 24 horas, com sigilo. (Fonte: 16)

### gestante
Porta: upa
Rótulo: Atenção, gestante
Placa: Saúde
Mapa: não
Título: Procure atendimento agora
Resumo: Esses sinais podem mostrar que algo não está bem com você ou com o bebê. Não espere a próxima consulta. (Fonte: 25)

#### Onde ir
- Vá ao serviço de saúde mais perto: o postinho, a sua maternidade de referência ou um serviço de urgência. (Fonte: 25)
- Se for grave, ligue 192. (Fonte: 25)

#### Maternidade de referência
- É a maternidade ligada ao seu pré-natal. Ter essa ligação desde o pré-natal ajuda na hora do parto. Se não sabe qual é a sua, pergunte no postinho. (Fonte: 25)

#### O que levar
- A Caderneta da Gestante. Leve sempre, em qualquer atendimento de urgência. (Fonte: 25)

### crianca
Porta: upa
Rótulo: Sinal de perigo
Título: Leve a criança agora a um serviço de urgência
Resumo: São sinais de perigo. A criança precisa ser vista agora, por exemplo numa UPA 24h ou num pronto-socorro. (Fonte: 26)

#### Se não conseguir ir
- Ligue 192. A ligação é grátis. (Fonte: 26)

#### O que levar
- A Caderneta da Criança. Leve sempre que for a um serviço de saúde. (Fonte: 26)

#### Onde fica em Vitória
- {{contato:upas-vitoria}}

### dengue
Porta: upa
Rótulo: Sinal de alarme da dengue
Título: Vá agora a um serviço de urgência
Resumo: Esses são sinais de alarme da dengue. Eles podem mostrar que a doença está piorando. (Fonte: 23, 24)

#### O que fazer
- Vá agora a um serviço de urgência, como a UPA 24h. (Fonte: 24)
- Não tome remédio por conta própria. (Fonte: 24)

#### Atenção
- Os sinais de alarme costumam aparecer quando a febre baixa, entre o 3º e o 7º dia da doença. Por isso, fique atento mesmo quando a febre passar. (Fonte: 24)

#### Onde fica em Vitória
- {{contato:upas-vitoria}}

### upa
Porta: upa
Título: Vá a uma UPA 24h
Resumo: Seu caso precisa de atendimento rápido. A UPA fica aberta 24 horas, todos os dias. (Fonte: 13)

#### O que a UPA faz
- Atende casos que precisam de atendimento rápido, como febre alta, corte, suspeita de fratura e vômito que não para. (Fonte: 13)
- Faz o primeiro atendimento. Se você precisar ser internado, encaminha para o hospital. (Fonte: 13)

#### Quem é atendido primeiro
- Não é por ordem de chegada. Um profissional avalia cada pessoa, e quem está mais grave é atendido primeiro. Isso se chama classificação de risco. (Fonte: 14, 22)
- Nos Prontos Atendimentos de Vitória, essa avaliação segue um protocolo chamado Manchester. (Fonte: 33)

#### O que levar
- Um documento com foto. (Fonte: 33)

#### Horário
- 24 horas, todos os dias. (Fonte: 13)

#### Onde fica em Vitória
- {{contato:upas-vitoria}}

#### Depois da UPA
- Procure o seu postinho para continuar o cuidado. É lá que a equipe acompanha a sua saúde ao longo do tempo. (Fonte: 4, 5)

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
- Acompanhe o seu pedido. Em Vitória, dá para ver a fila pelo Minha Especialidade, no celular ou nos totens das Unidades de Saúde. (Fonte: 35)
- Depois da consulta, volte ao postinho. A equipe continua cuidando de você. (Fonte: 4)

#### Por que começar pelo postinho
- Muitas vezes, o postinho já cuida do seu problema ali mesmo, sem fila de especialista. (Fonte: 4, 22)
- Assim, quem está mais grave é atendido antes. (Fonte: 8)

#### Dica
- Mudou de telefone ou de endereço? Avise o postinho. Assim você não perde o aviso da consulta.

#### O que levar
- Documento com foto e CPF. Para pegar remédio, leve também a receita. (Fonte: 37)
- Ainda não tem o Cartão SUS? Em Vitória, dá para fazer na UBS. (Fonte: 34)

#### Dúvidas sobre consulta marcada
- {{contato:consulta-marcada}}

### ubs
Porta: ubs
Título: Vá ao postinho (UBS)
Resumo: O postinho é a principal porta de entrada do SUS. Lá, uma equipe perto da sua casa cuida de você e da sua família ao longo do tempo. (Fonte: 4, 5)

#### Por que ir ao postinho
- Fica perto de casa e é grátis. (Fonte: 3, 4)
- A equipe conhece você e sua família e acompanha a sua saúde ao longo do tempo. (Fonte: 5)
- Cuida antes de você ficar doente: vacinas, pré-natal e exames de rotina. (Fonte: 4, 7, 25)
- Também recebe quem chega sem hora marcada, quando fica doente, e vê o que é mais urgente. (Fonte: 22)
- Se você precisar, é o postinho que encaminha para o especialista. (Fonte: 8)
- O trabalho das equipes de Saúde da Família ajudou a diminuir as mortes de bebês e as internações que dava para evitar. (Fonte: 5)

#### O que o postinho faz
- Consultas, exames e vacinas. (Fonte: 4)
- Acompanha pressão alta e diabetes. (Fonte: 3, 6)
- Pré-natal, as consultas da gravidez. Comece o quanto antes, de preferência nos 3 primeiros meses. (Fonte: 25)
- Renova a receita do remédio que você usa todo dia. (Fonte: 22)
- Cuida de sintomas leves, como gripe, febre baixa e dor de garganta. (Fonte: 12, 22)

#### O que levar
- Documento com foto e CPF. (Fonte: 34, 37)
- Cartão SUS. Ainda não tem? Em Vitória, dá para fazer na UBS. (Fonte: 34)
- As receitas e o nome dos remédios que você usa. Para pegar remédio, leve também a receita. (Fonte: 8, 37)
- Os resultados dos exames que você já fez. (Fonte: 8)
- A caderneta de vacinação. Na gravidez, a caderneta da gestante, em todas as consultas. (Fonte: 7, 25)

#### Como marcar em Vitória
- Faça um cadastro na UBS do seu bairro. Cada equipe cuida das pessoas de uma área. (Fonte: 34)
- Marque a consulta na UBS ou pela internet. Depois, confirme ou cancele pelo Confirma Vitória. (Fonte: 34)
- Mudou de telefone ou de endereço? Avise a UBS. (Fonte: 34)

#### Horário
- Em Vitória, a maioria das UBS abre de segunda a sexta, das 7h às 17h ou às 18h. (Fonte: 34)
- Seis UBS abrem até mais tarde e também nos fins de semana e feriados: Jardim Camburi, Maria Ortiz, Maruípe, Praia do Suá, Santo Antônio e São Pedro V. (Fonte: 34)

#### Onde fica
- Procure a UBS do seu bairro. (Fonte: 34)
- Para achar sua UBS: {{contato:achar-ubs}}

#### Se piorar
- Se aparecer um sinal de alerta, ligue 192.

### duvida
Porta: ubs
Título: Comece pelo postinho (UBS)
Resumo: O postinho é a principal porta de entrada do SUS. Ele avalia seu caso e, se for preciso, encaminha para outro serviço. (Fonte: 4, 8)

#### Por que ir ao postinho
- Fica perto de casa e é grátis. (Fonte: 3, 4)
- A equipe conhece você e sua família e acompanha a sua saúde ao longo do tempo. (Fonte: 5)
- Também recebe quem chega sem hora marcada, quando fica doente, e vê o que é mais urgente. (Fonte: 22)

#### O que levar
- Documento com foto e CPF. Para pegar remédio, leve também a receita. (Fonte: 37)
- Ainda não tem o Cartão SUS? Em Vitória, dá para fazer na UBS. (Fonte: 34)

#### Onde fica
- Procure a UBS do seu bairro. Em Vitória, é preciso fazer um cadastro lá. (Fonte: 34)
- Para achar sua UBS: {{contato:achar-ubs}}

#### Se piorar
- Se aparecer um sinal de alerta, ligue 192.
