# Teste seus conhecimentos (roteiro do site)

> **STATUS: RASCUNHO — pendente de revisão dos autores.**
> Este arquivo é o roteiro de "Mito ou verdade" e "Você decide" no site. O texto saiu de `cartilha.md`. Os números de `(Fonte: N)` são os mesmos das Referências da cartilha.
>
> **Como editar:**
> - Cada item começa com `### ` e um nome curto, sem espaços (ex.: `### upa-rapida`).
> - `Rodada:` diz em qual rodada o item aparece: `1` (medalha Postinho: o básico), `2` (medalha UPA: urgência e caminhos) ou `3` (medalha SAMU: sinais de alerta e direitos). Cada rodada tem 8 itens em cada jogo.
> - Em "Mito ou verdade": `Frase:`, `Resposta:` (`Mito` ou `Verdade`) e `Explicação:`.
> - Em "Você decide": `Situação:`, `Resposta:` (`ubs`, `upa` ou `samu`) e `Explicação:`.
> - O site sorteia a ordem dos itens dentro de cada rodada.
> - Depois de editar, rode `python3 site/build.py`. Ele avisa se algo estiver errado.

## Mito ou verdade

### carteira
Rodada: 1
Frase: O SUS é só para quem tem carteira assinada.
Resposta: Mito
Explicação: Antes do SUS era assim. Hoje, o SUS é para todos e é gratuito. (Fonte: 3)

### so-vacina
Rodada: 1
Frase: O postinho só serve para dar vacina.
Resposta: Mito
Explicação: O postinho faz consultas, exames e vacinas, acompanha pressão alta e diabetes, faz o pré-natal e também recebe quem chega doente, sem hora marcada. (Fonte: 4, 22, 25)

### especialista
Rodada: 1
Frase: Para ir ao especialista, preciso passar pelo postinho.
Resposta: Verdade
Explicação: No SUS, você não marca o especialista direto. O postinho avalia seu caso e, se precisar, faz o encaminhamento. (Fonte: 8)

### upa-24h
Rodada: 1
Frase: A UPA fica aberta 24 horas, todos os dias.
Resposta: Verdade
Explicação: A UPA 24h funciona o dia todo, todos os dias da semana. Em Vitória, os Prontos Atendimentos de São Pedro e da Praia do Suá também abrem 24 horas. (Fonte: 13, 33)

### samu-consulta
Rodada: 1
Frase: Posso chamar o SAMU para me levar a uma consulta.
Resposta: Mito
Explicação: O SAMU é para emergência. Não ligue para o SAMU para levar alguém a consulta ou exame. (Fonte: 12)

### vacina-paga
Rodada: 1
Frase: No SUS, eu pago pelas vacinas do calendário.
Resposta: Mito
Explicação: O SUS é gratuito. As vacinas do calendário são aplicadas no postinho, para crianças, adolescentes, adultos, idosos e gestantes. (Fonte: 3, 4, 7)

### so-marcado
Rodada: 1
Frase: O postinho só atende quem tem consulta marcada.
Resposta: Mito
Explicação: O postinho também recebe quem chega doente, sem hora marcada. A equipe escuta a pessoa e vê o que é mais urgente. (Fonte: 22)

### agente
Rodada: 1
Frase: O agente comunitário de saúde visita as casas do bairro.
Resposta: Verdade
Explicação: O agente comunitário faz parte da equipe de Saúde da Família. Ele visita as casas e ajuda a equipe a conhecer as famílias do bairro. (Fonte: 30)

### upa-rapida
Rodada: 2
Frase: Na UPA eu sou atendido mais rápido do que no postinho.
Resposta: Mito
Explicação: Na UPA, não é por ordem de chegada. Um profissional avalia cada pessoa, e quem está mais grave é atendido primeiro. Por isso, quem tem um caso leve pode esperar mais. (Fonte: 14, 22)

### hospital-direto
Rodada: 2
Frase: Para fazer um tratamento no hospital, é só chegar lá.
Resposta: Mito
Explicação: Você não vai ao hospital direto para esses tratamentos. Você chega lá com encaminhamento do postinho ou pela emergência. (Fonte: 8, 12, 13)

### fila
Rodada: 2
Frase: Na fila do especialista, quem pediu primeiro é sempre chamado primeiro.
Resposta: Mito
Explicação: A regulação vê se cada caso é grave. Quem está mais grave é chamado primeiro. Em Vitória, a Gerência de Regulação dá prioridade aos casos mais urgentes. (Fonte: 8, 10, 35)

### ligacao-192
Rodada: 2
Frase: A ligação para o 192 é paga.
Resposta: Mito
Explicação: A ligação para o SAMU é grátis, de telefone fixo ou celular. (Fonte: 12)

### dente
Rodada: 2
Frase: Dor de dente é caso de chamar o SAMU.
Resposta: Mito
Explicação: Dor de dente não é caso de SAMU. Procure o postinho. Em Vitória, os Prontos Atendimentos também atendem urgência de dentista. (Fonte: 12, 33)

### voltar
Rodada: 2
Frase: Depois de ser atendido na UPA ou no hospital, devo voltar ao postinho.
Resposta: Verdade
Explicação: O postinho continua cuidando de você depois. É lá que a equipe acompanha a sua saúde ao longo do tempo. (Fonte: 4, 5)

### telefone
Rodada: 2
Frase: Se eu mudar de telefone ou de endereço, devo avisar o postinho.
Resposta: Verdade
Explicação: Assim você não perde o aviso da consulta. Em Vitória, a prefeitura pede para atualizar o cadastro sempre que mudar o telefone ou o endereço. (Fonte: 34)

### remedio-gratis
Rodada: 2
Frase: O remédio da pressão alta pode ser pego de graça no SUS.
Resposta: Verdade
Explicação: O SUS dá remédios de graça na UBS e no Farmácia Popular. Leve documento com foto, CPF e a receita. (Fonte: 37)

### sem-papelada
Rodada: 3
Frase: Na urgência, o serviço de saúde deve me atender mesmo sem senha ou papelada.
Resposta: Verdade
Explicação: Na urgência e na emergência, qualquer serviço de saúde deve receber e cuidar de você, e encaminhar para outro serviço se precisar. (Fonte: 8)

### segunda-opiniao
Rodada: 3
Frase: Posso pedir a opinião de outro profissional sobre o meu caso.
Resposta: Verdade
Explicação: Pedir uma segunda opinião é um direito de quem usa o SUS. (Fonte: 8)

### avc-minuto
Rodada: 3
Frase: No AVC (derrame), cada minuto conta.
Resposta: Verdade
Explicação: Quanto mais rápido for o atendimento, maior a chance de sobreviver e de se recuperar. Ligue 192 na hora e anote o horário em que os sinais começaram. (Fonte: 15, 27)

### infarto-forte
Rodada: 3
Frase: O infarto sempre causa uma dor muito forte no peito.
Resposta: Mito
Explicação: A dor pode ser um aperto ou um peso. Em idosos e em quem tem diabetes, o infarto pode aparecer só como falta de ar ou um mal-estar de repente. (Fonte: 21, 28)

### dengue-febre
Rodada: 3
Frase: Na dengue, quando a febre passa, o perigo acabou.
Resposta: Mito
Explicação: Os sinais de alarme da dengue costumam aparecer quando a febre baixa, entre o 3º e o 7º dia. Dor forte na barriga, vômitos que não param ou sangramento pedem atendimento de urgência na hora. (Fonte: 24)

### bebe-febre
Rodada: 3
Frase: Em bebê com menos de 2 meses, qualquer febre é sinal de perigo.
Resposta: Verdade
Explicação: Para bebês com menos de 2 meses, febre de 37,5 °C ou mais é um sinal de perigo. Leve o bebê logo a um serviço de urgência. (Fonte: 26)

### acompanhante
Rodada: 3
Frase: A mulher tem direito a um acompanhante nas consultas e nos exames.
Resposta: Verdade
Explicação: Toda mulher pode ter um acompanhante adulto, que ela escolhe, em consultas, exames e outros atendimentos, sem precisar avisar antes. (Fonte: 31)

### nome-doenca
Rodada: 3
Frase: O profissional pode me chamar por um número ou pelo nome da minha doença.
Resposta: Mito
Explicação: Você tem direito de ser chamado pelo nome que usa. Ninguém pode chamar você por número ou pelo nome da doença. (Fonte: 8)

## Você decide

### gripe
Rodada: 1
Situação: Estou com gripe: nariz escorrendo, tosse e febre baixa há dois dias.
Resposta: ubs
Explicação: É um sintoma leve. O postinho avalia e orienta. Se aparecer falta de ar forte, ligue 192. (Fonte: 12, 13)

### vacina
Rodada: 1
Situação: A vacina do meu filho está atrasada.
Resposta: ubs
Explicação: As vacinas do calendário são aplicadas no postinho. Leve a caderneta de vacinação. (Fonte: 4, 7)

### cardiologista
Rodada: 1
Situação: Quero passar com um cardiologista.
Resposta: ubs
Explicação: O médico do postinho avalia seu caso. Se precisar, ele faz o encaminhamento para o especialista. (Fonte: 8)

### receita
Rodada: 1
Situação: Meu remédio de pressão está acabando.
Resposta: ubs
Explicação: No postinho você renova a receita e acompanha a pressão. Não espere o remédio acabar. (Fonte: 3, 22)

### gravida
Rodada: 1
Situação: Descobri que estou grávida.
Resposta: ubs
Explicação: O pré-natal é feito, de preferência, no postinho. Comece o quanto antes, de preferência nos 3 primeiros meses. (Fonte: 25)

### peito
Rodada: 1
Situação: Meu pai sentiu dor forte no peito de repente e está suando frio.
Resposta: samu
Explicação: Pode ser infarto. É uma emergência. Não espere a dor passar. (Fonte: 12, 21)

### corte
Rodada: 1
Situação: Eu me cortei. O corte está aberto, mas sangra pouco.
Resposta: upa
Explicação: Pode precisar de ponto. Corte com pouco sangue não é caso de SAMU. (Fonte: 12, 13)

### braco
Rodada: 1
Situação: Caí, meu braço está inchado e parece torto.
Resposta: upa
Explicação: Pode ser fratura (osso quebrado). A UPA atende suspeita de fratura e encaminha para o hospital se precisar. (Fonte: 13)

### avc
Rodada: 2
Situação: Minha avó ficou com a boca torta e não consegue mexer um braço.
Resposta: samu
Explicação: São sinais de AVC (derrame). O tratamento precisa começar o mais rápido possível. (Fonte: 12, 15)

### febre
Rodada: 2
Situação: Meu filho de 3 anos está com febre acima de 39 °C à noite, mas está acordado e respirando bem.
Resposta: upa
Explicação: Febre acima de 39 °C é caso de UPA, e o postinho está fechado. Fique atento aos sinais de perigo: respiração rápida, não conseguir beber, vomitar tudo, ficar muito sonolenta, com dificuldade para acordar. Com eles, vá na hora a um serviço de urgência. Se não der para levar, ligue 192. (Fonte: 13, 26)

### costas
Rodada: 2
Situação: Estou com dor nas costas há algumas semanas. Não tenho febre nem fraqueza nas pernas.
Resposta: ubs
Explicação: Dor antiga, sem sinais de alerta, não é caso de SAMU nem de UPA. O postinho avalia, trata e encaminha se for preciso. (Fonte: 12, 22)

### convulsao
Rodada: 2
Situação: Meu vizinho caiu no chão e está se debatendo, numa convulsão.
Resposta: samu
Explicação: Convulsão é um caso para chamar o SAMU. Ligue 192 e siga as orientações do médico ao telefone. (Fonte: 12)

### xixi
Rodada: 2
Situação: Estou com ardência para fazer xixi desde ontem. Não tenho febre.
Resposta: ubs
Explicação: O postinho atende esse tipo de queixa no mesmo dia, mesmo sem consulta marcada. (Fonte: 22)

### triste
Rodada: 2
Situação: Ando muito triste e sem vontade de fazer nada há semanas.
Resposta: ubs
Explicação: O postinho é um lugar para buscar ajuda e, se precisar, encaminha para o CAPS, o serviço do SUS para saúde mental. Se tiver vontade de tirar a própria vida, ligue 188 (CVV) ou 192 agora. (Fonte: 16)

### vomito
Rodada: 2
Situação: É noite e estou vomitando sem parar. Não consigo nem beber água.
Resposta: upa
Explicação: Vômito que não para é caso de UPA, que abre 24 horas. Em Vitória, procure um dos Prontos Atendimentos. (Fonte: 13, 33)

### rim
Rodada: 2
Situação: Estou com uma cólica muito forte do lado das costas, que vai para a barriga. Acho que é pedra no rim.
Resposta: upa
Explicação: Cólica de rim é caso de UPA. Não é caso de chamar o SAMU. (Fonte: 12, 13)

### bebe-respira
Rodada: 3
Situação: Meu bebê de 1 ano está respirando muito rápido e não quer mamar.
Resposta: upa
Explicação: Respiração rápida e não conseguir mamar são sinais de perigo na criança. Leve agora a um serviço de urgência. Se não conseguir levar, ligue 192. (Fonte: 26)

### dengue
Rodada: 3
Situação: Estou com dengue. A febre passou, mas agora tenho dor forte na barriga e vomito muito.
Resposta: upa
Explicação: São sinais de alarme da dengue, que costumam aparecer quando a febre baixa. Vá agora a um serviço de urgência e não tome remédio por conta própria. (Fonte: 24)

### falta-ar
Rodada: 3
Situação: Minha mãe não consegue falar uma frase inteira de tanta falta de ar, e os lábios estão roxos.
Resposta: samu
Explicação: É falta de ar grave, uma emergência. Ligue 192 agora. (Fonte: 12, 29)

### diabetes
Rodada: 3
Situação: Meu avô tem diabetes. De repente, ficou com um mal-estar forte, suor frio e falta de ar, mas sem dor no peito.
Resposta: samu
Explicação: Em idosos e em quem tem diabetes, o infarto pode aparecer sem dor no peito, só com falta de ar ou mal-estar de repente. Ligue 192. (Fonte: 21, 28)

### moto
Rodada: 3
Situação: Vi um acidente de moto. O motociclista está caído no chão, de capacete.
Resposta: samu
Explicação: Ligue 192. Não toque na vítima, não tire o capacete e não dê água. Sinalize a rua. (Fonte: 12)

### veneno
Rodada: 3
Situação: Meu filho de 2 anos bebeu um produto de limpeza.
Resposta: samu
Explicação: Envenenamento é caso de chamar o SAMU. Ligue 192. Para dúvidas sobre intoxicação, existe o Disque-Intoxicação, 0800 722 6001. (Fonte: 12, 17)

### febre-dias
Rodada: 3
Situação: Estou com febre baixa há 4 dias. Não tenho falta de ar nem outros sinais de alerta.
Resposta: ubs
Explicação: Febre que dura dias, sem sinais de alerta, não é caso de SAMU. O postinho avalia e investiga a causa. (Fonte: 12, 22)

### pressao
Rodada: 3
Situação: Medi a pressão na farmácia e deu 15 por 9. Estou me sentindo bem.
Resposta: ubs
Explicação: Sem sinais de alerta, procure o postinho para medir de novo e, se for preciso, começar o acompanhamento. Se tiver dor no peito, falta de ar ou sinais de AVC, ligue 192. (Fonte: 21, 22, 37)
