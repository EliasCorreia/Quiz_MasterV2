const bancoDeDados = {
    mundo: {
        categoria: "Mundo",
        perguntas: [
            { pergunta: "Qual é a capital do Canadá?", opcoes: ["Ottawa", "Toronto", "Vancouver", "Montreal"], respostaCorreta: "Ottawa" },
            { pergunta: "Qual é o maior país da América Central em área territorial?", opcoes: ["Costa Rica", "Honduras", "Panamá", "Nicarágua"], respostaCorreta: "Nicarágua" },
            { pergunta: "Em qual país fica localizada a cidade histórica de Petra?", opcoes: ["Egito", "Jordânia", "Líbano", "Síria"], respostaCorreta: "Jordânia" },
            { pergunta: "Qual é a capital da Turquia?", opcoes: ["Istambul", "Esmirna", "Ancara", "Antália"], respostaCorreta: "Ancara" },
            { pergunta: "Qual rio atravessa a cidade de Londres?", opcoes: ["Rio Tâmisa", "Rio Sena", "Rio Danúbio", "Rio Reno"], respostaCorreta: "Rio Tâmisa" },
            { pergunta: "Qual é o país mais extenso do continente africano em área territorial?", opcoes: ["República Democrática do Congo", "Sudão", "Líbia", "Argélia"], respostaCorreta: "Argélia" },
            { pergunta: "Qual é a capital de Angola?", opcoes: ["Benguela", "Luanda", "Huambo", "Lubango"], respostaCorreta: "Luanda" },
            { pergunta: "Qual estreito separa a Ásia da América do Norte?", opcoes: ["Estreito de Gibraltar", "Estreito de Ormuz", "Estreito de Bering", "Estreito de Magalhães"], respostaCorreta: "Estreito de Bering" },
            { pergunta: "Qual é a moeda oficial do Reino Unido?", opcoes: ["Libra Esterlina", "Euro", "Dólar Britânico", "Franco"], respostaCorreta: "Libra Esterlina" },
            { pergunta: "Em qual país está situado o Monte Fuji?", opcoes: ["China", "Coreia do Sul", "Vietnã", "Japão"], respostaCorreta: "Japão" },
            { pergunta: "Qual é a capital da Austrália?", opcoes: ["Sydney", "Canberra", "Melbourne", "Perth"], respostaCorreta: "Canberra" },
            { pergunta: "Qual é o rio mais longo do mundo?", opcoes: ["Rio Amazonas", "Rio Mississipi", "Rio Nilo", "Rio Yangtzé"], respostaCorreta: "Rio Nilo" },
            { pergunta: "Em que país fica o deserto do Atacama?", opcoes: ["Chile", "Argentina", "Peru", "Bolívia"], respostaCorreta: "Chile" },
            { pergunta: "Qual é a montanha mais alta do mundo?", opcoes: ["K2", "Kangchenjunga", "Makalu", "Monte Everest"], respostaCorreta: "Monte Everest" },
            { pergunta: "Qual é o maior oceano da Terra?", opcoes: ["Oceano Atlântico", "Oceano Pacífico", "Oceano Índico", "Oceano Ártico"], respostaCorreta: "Oceano Pacífico" },
            { pergunta: "Qual é a capital da Itália?", opcoes: ["Milão", "Nápoles", "Roma", "Veneza"], respostaCorreta: "Roma" },
            { pergunta: "Qual país tem o formato de uma bota?", opcoes: ["Itália", "Espanha", "Grécia", "França"], respostaCorreta: "Itália" },
            { pergunta: "Qual é o menor país do mundo em área territorial?", opcoes: ["Mônaco", "Liechtenstein", "San Marino", "Vaticano"], respostaCorreta: "Vaticano" },
            { pergunta: "Qual é a capital do Egito?", opcoes: ["Alexandria", "Cairo", "Luxor", "Giza"], respostaCorreta: "Cairo" },
            { pergunta: "Qual é o deserto mais quente do mundo?", opcoes: ["Deserto de Gobi", "Deserto de Atacama", "Deserto do Saara", "Kalahari"], respostaCorreta: "Deserto do Saara" },
            { pergunta: "Qual é a capital da Argentina?", opcoes: ["Buenos Aires", "Córdoba", "Rosário", "Mendoza"], respostaCorreta: "Buenos Aires" },
            { pergunta: "Qual é o país mais populoso do mundo atualmente?", opcoes: ["China", "Estados Unidos", "Indonésia", "Índia"], respostaCorreta: "Índia" },
            { pergunta: "Qual é a capital da Alemanha?", opcoes: ["Munique", "Berlim", "Frankfurt", "Hamburgo"], respostaCorreta: "Berlim" },
            { pergunta: "Qual é o maior arquipélago do mundo?", opcoes: ["Filipinas", "Japão", "Indonésia", "Nova Zelândia"], respostaCorreta: "Indonésia" },
            { pergunta: "Qual é a capital da França?", opcoes: ["Paris", "Lyon", "Marselha", "Nice"], respostaCorreta: "Paris" },
            { pergunta: "Qual é o rio mais caudaloso do mundo?", opcoes: ["Rio Nilo", "Rio Congo", "Rio Yangtzé", "Rio Amazonas"], respostaCorreta: "Rio Amazonas" },
            { pergunta: "Qual é a capital do Japão?", opcoes: ["Osaka", "Tóquio", "Quioto", "Hiroshima"], respostaCorreta: "Tóquio" },
            { pergunta: "Em que continente fica o deserto de Gobi?", opcoes: ["África", "Oceania", "Ásia", "América do Sul"], respostaCorreta: "Ásia" },
            { pergunta: "Qual é a capital do México?", opcoes: ["Cidade do México", "Guadalajara", "Cancún", "Monterrey"], respostaCorreta: "Cidade do México" },
            { pergunta: "Qual é o país com maior extensão territorial do mundo?", opcoes: ["China", "Canadá", "Estados Unidos", "Rússia"], respostaCorreta: "Rússia" },
            { pergunta: "Qual é a capital da Rússia?", opcoes: ["São Petersburgo", "Moscou", "Novosibirsk", "Ecaterimburgo"], respostaCorreta: "Moscou" },
            { pergunta: "Qual é a cachoeira mais alta do mundo?", opcoes: ["Cachoeira do Iguaçu", "Cachoeira Victoria", "Salto Ángel", "Niágara"], respostaCorreta: "Salto Ángel" },
            { pergunta: "Qual é a capital da Coreia do Sul?", opcoes: ["Seul", "Busan", "Incheon", "Daegu"], respostaCorreta: "Seul" },
            { pergunta: "Qual é o canal que liga o Mar Mediterrâneo ao Mar Vermelho?", opcoes: ["Canal do Panamá", "Canal de Kiel", "Canal de Corinto", "Canal de Suez"], respostaCorreta: "Canal de Suez" },
            { pergunta: "Qual é a capital de Portugal?", opcoes: ["Porto", "Lisboa", "Coimbra", "Braga"], respostaCorreta: "Lisboa" },
            { pergunta: "Qual é a ilha de maior extensão territorial do mundo?", opcoes: ["Madagáscar", "Nova Guiné", "Groenlândia", "Bornéu"], respostaCorreta: "Groenlândia" },
            { pergunta: "Qual é a capital dos Estados Unidos?", opcoes: ["Washington, D.C.", "Nova Iorque", "Los Angeles", "Chicago"], respostaCorreta: "Washington, D.C." },
            { pergunta: "Qual é o mar que banha a costa leste do Brasil?", opcoes: ["Mar Caribe", "Mar Mediterrâneo", "Mar Vermelho", "Oceano Atlântico"], respostaCorreta: "Oceano Atlântico" },
            { pergunta: "Qual é a capital da China?", opcoes: ["Xangai", "Pequim", "Hong Kong", "Shenzhen"], respostaCorreta: "Pequim" },
            { pergunta: "Qual é o ponto mais baixo da superfície terrestre?", opcoes: ["Depressão de Turfan", "Vale da Morte", "Mar Morto", "Lago Assal"], respostaCorreta: "Mar Morto" },
            { pergunta: "Qual é a capital da Espanha?", opcoes: ["Madri", "Barcelona", "Sevilha", "Valência"], respostaCorreta: "Madri" },
            { pergunta: "Qual é o oceano situado entre a África, a Índia e a Austrália?", opcoes: ["Oceano Pacífico", "Oceano Atlântico", "Oceano Ártico", "Oceano Índico"], respostaCorreta: "Oceano Índico" },
            { pergunta: "Qual é a capital da Colômbia?", opcoes: ["Medellín", "Bogotá", "Cali", "Cartagena"], respostaCorreta: "Bogotá" },
            { pergunta: "Qual é o país europeu conhecido por seus moinhos de vento e tulipas?", opcoes: ["Bélgica", "Dinamarca", "Países Baixos", "Alemanha"], respostaCorreta: "Países Baixos" },
            { pergunta: "Qual é a capital do Chile?", opcoes: ["Santiago", "Valparaíso", "Concepción", "Antofagasta"], respostaCorreta: "Santiago" },
            { pergunta: "Qual é o deserto localizado no sul da África?", opcoes: ["Deserto do Saara", "Deserto de Atacama", "Deserto de Mojave", "Deserto do Kalahari"], respostaCorreta: "Deserto do Kalahari" },
            { pergunta: "Qual é a capital da Suécia?", opcoes: ["Oslo", "Estocolmo", "Helsinque", "Copenhague"], respostaCorreta: "Estocolmo" },
            { pergunta: "Qual é a capital da Noruega?", opcoes: ["Estocolmo", "Copenhague", "Oslo", "Helsinque"], respostaCorreta: "Oslo" },
            { pergunta: "Qual é a maior floresta tropical do mundo?", opcoes: ["Floresta Amazônica", "Floresta do Congo", "Floresta de Danúbio", "Floresta de Taiga"], respostaCorreta: "Floresta Amazônica" },
            { pergunta: "Qual é a capital da Índia?", opcoes: ["Mumbai", "Bangalore", "Calcutá", "Nova Délhi"], respostaCorreta: "Nova Délhi" },
            { pergunta: "Qual é a cordilheira que separa a Europa da Ásia?", opcoes: ["Alpes", "Montes Urais", "Cordilheira dos Andes", "Montanhas Rochosas"], respostaCorreta: "Montes Urais" },
            { pergunta: "Qual é a capital da Grécia?", opcoes: ["Esparta", "Salônica", "Atenas", "Patras"], respostaCorreta: "Atenas" },
            { pergunta: "Qual é o país com maior litoral do mundo?", opcoes: ["Canadá", "Austrália", "Rússia", "Indonésia"], respostaCorreta: "Canadá" },
            { pergunta: "Qual é a capital da Islândia?", opcoes: ["Oslo", "Helsinque", "Dublin", "Reykjavík"], respostaCorreta: "Reykjavík" },
            { pergunta: "Qual é o lago mais profundo do mundo?", opcoes: ["Lago Superior", "Lago Baikal", "Lago Vitória", "Lago Tanganica"], respostaCorreta: "Lago Baikal" },
            { pergunta: "Qual é a capital da Bélgica?", opcoes: ["Bruges", "Antuérpia", "Bruxelas", "Gante"], respostaCorreta: "Bruxelas" },
            { pergunta: "Qual é o estreito que separa a Europa do continente africano?", opcoes: ["Estreito de Gibraltar", "Estreito de Bering", "Estreito de Ormuz", "Estreito de Malaca"], respostaCorreta: "Estreito de Gibraltar" },
            { pergunta: "Qual é a capital da Dinamarca?", opcoes: ["Estocolmo", "Oslo", "Helsinque", "Copenhague"], respostaCorreta: "Copenhague" },
            { pergunta: "Qual é o país conhecido como a 'Terra do Sol Nascente'?", opcoes: ["China", "Japão", "Coreia do Sul", "Tailândia"], respostaCorreta: "Japão" },
            { pergunta: "Qual é a capital da Finlândia?", opcoes: ["Estocolmo", "Oslo", "Helsinque", "Tallinn"], respostaCorreta: "Helsinque" },
            { pergunta: "Qual é o rio mais longo da Europa?", opcoes: ["Rio Volga", "Rio Danúbio", "Rio Reno", "Rio Loire"], respostaCorreta: "Rio Volga" },
            { pergunta: "Qual é a capital da Hungria?", opcoes: ["Bucareste", "Praga", "Viena", "Budapeste"], respostaCorreta: "Budapeste" },
            { pergunta: "Qual é a capital da Polônia?", opcoes: ["Cracóvia", "Varsóvia", "Gdansk", "Breslávia"], respostaCorreta: "Varsóvia" },
            { pergunta: "Qual é a maior ilha do mar Mediterrâneo?", opcoes: ["Sardenha", "Córsega", "Sicília", "Chipre"], respostaCorreta: "Sicília" },
            { pergunta: "Qual é a capital da Áustria?", opcoes: ["Viena", "Salzburgo", "Innsbruck", "Graz"], respostaCorreta: "Viena" },
            { pergunta: "Qual é o nome do mar que fica entre a Europa, a Ásia e a África?", opcoes: ["Mar Vermelho", "Mar Cáspio", "Mar Negro", "Mar Mediterrâneo"], respostaCorreta: "Mar Mediterrâneo" },
            { pergunta: "Qual é a capital da Suíça?", opcoes: ["Zurique", "Berna", "Genebra", "Basileia"], respostaCorreta: "Berna" },
            { pergunta: "Qual é o principal rio que passa por Paris?", opcoes: ["Rio Reno", "Rio Danúbio", "Rio Sena", "Rio Tâmisa"], respostaCorreta: "Rio Sena" },
            { pergunta: "Qual é a capital da Irlanda?", opcoes: ["Dublin", "Belfast", "Cork", "Galway"], respostaCorreta: "Dublin" },
            { pergunta: "Qual é o país com maior população da América do Sul?", opcoes: ["Argentina", "Colômbia", "Peru", "Brasil"], respostaCorreta: "Brasil" },
            { pergunta: "Qual é a capital da Romênia?", opcoes: ["Sófia", "Bucareste", "Belgrado", "Budapeste"], respostaCorreta: "Bucareste" },
            { pergunta: "Qual é a montanha mais alta da África?", opcoes: ["Monte Quênia", "Monte Stanley", "Monte Kilimanjaro", "Monte Elgon"], respostaCorreta: "Monte Kilimanjaro" },
            { pergunta: "Qual é a capital da Tailândia?", opcoes: ["Bangkok", "Hanói", "Kuala Lumpur", "Jacarta"], respostaCorreta: "Bangkok" },
            { pergunta: "Qual é o menor estado dos Estados Unidos em área?", opcoes: ["Delaware", "Connecticut", "Havaí", "Rhode Island"], respostaCorreta: "Rhode Island" },
            { pergunta: "Qual é a capital das Filipinas?", opcoes: ["Cebu", "Manila", "Davao", "Quezon City"], respostaCorreta: "Manila" },
            { pergunta: "Qual é o estreito que separa a península de Malaca da ilha de Sumatra?", opcoes: ["Estreito de Ormuz", "Estreito de Bering", "Estreito de Malaca", "Estreito de Gibraltar"], respostaCorreta: "Estreito de Malaca" },
            { pergunta: "Qual é a capital do Vietnã?", opcoes: ["Hanói", "Ho Chi Minh", "Da Nang", "Hue"], respostaCorreta: "Hanói" },
            { pergunta: "Qual é a capital da Nova Zelândia?", opcoes: ["Auckland", "Christchurch", "Hamilton", "Wellington"], respostaCorreta: "Wellington" },
            { pergunta: "Qual é o deserto localizado na Mongólia e na China?", opcoes: ["Deserto do Saara", "Deserto de Gobi", "Deserto de Atacama", "Deserto de Mojave"], respostaCorreta: "Deserto de Gobi" },
            { pergunta: "Qual é a capital da Ucrânia?", opcoes: ["Lviv", "Odessa", "Kiev", "Kharkiv"], respostaCorreta: "Kiev" },
            { pergunta: "Qual é o rio mais longo da Ásia?", opcoes: ["Rio Yangtzé (Rio Azul)", "Rio Ganges", "Rio Indo", "Rio Mekong"], respostaCorreta: "Rio Yangtzé (Rio Azul)" },
            { pergunta: "Qual é a capital de Cuba?", opcoes: ["Santiago de Cuba", "Varadero", "Camagüey", "Havana"], respostaCorreta: "Havana" },
            { pergunta: "Qual é o país com maior número de ilhas no mundo?", opcoes: ["Indonésia", "Suécia", "Filipinas", "Finlândia"], respostaCorreta: "Suécia" },
            { pergunta: "Qual é a capital da República Tcheca?", opcoes: ["Bratislava", "Varsóvia", "Praga", "Budapeste"], respostaCorreta: "Praga" },
            { pergunta: "Qual é o oceano que banha a costa oeste dos Estados Unidos?", opcoes: ["Oceano Pacífico", "Oceano Atlântico", "Oceano Índico", "Oceano Ártico"], respostaCorreta: "Oceano Pacífico" },
            { pergunta: "Qual é a capital da Venezuela?", opcoes: ["Maracaibo", "Valência", "Barquisimeto", "Caracas"], respostaCorreta: "Caracas" },
            { pergunta: "Qual é o golfo que separa a Península Arábica do Irã?", opcoes: ["Golfo do México", "Golfo Pérsico", "Golfo de Omã", "Golfo de Bengala"], respostaCorreta: "Golfo Pérsico" },
            { pergunta: "Qual é o país mais extenso da América do Sul em área territorial?", opcoes: ["Brasil", "Argentina", "Peru", "Colômbia"], respostaCorreta: "Brasil" },
            { pergunta: "Qual é o nome do mar interior situado entre a Arábia Saudita e o Egito?", opcoes: ["Mar Cáspio", "Mar Vermelho", "Mar Negro", "Mar Mediterrâneo"], respostaCorreta: "Mar Vermelho" },
            { pergunta: "Qual é a capital do Quênia?", opcoes: ["Kampala", "Dar es Salaam", "Nairóbi", "Adis Abeba"], respostaCorreta: "Nairóbi" },
            { pergunta: "Qual é a cordilheira mais longa do mundo na superfície terrestre?", opcoes: ["Montes Apalaches", "Cordilheira dos Andes", "Montes Zagros", "Alpes Escandinavos"], respostaCorreta: "Cordilheira dos Andes" },
            { pergunta: "Qual é o país conhecido como 'A Terra dos Mil Lagos'?", opcoes: ["Finlândia", "Suécia", "Noruega", "Estônia"], respostaCorreta: "Finlândia" },
            { pergunta: "Qual é a capital da Croácia?", opcoes: ["Liubliana", "Sarajevo", "Zagreb", "Belgrado"], respostaCorreta: "Zagreb" },
            { pergunta: "Em qual país fica localizada a Cordilheira do Cáucaso ao lado da Rússia e da Geórgia?", opcoes: ["Armênia", "Cazaquistão", "Turcomenistão", "Uzbequistão"], respostaCorreta: "Armênia" },
            { pergunta: "Qual é o nome do estreito que liga o Golfo Pérsico ao Golfo de Omã?", opcoes: ["Estreito de Bósforo", "Estreito de Ormuz", "Estreito de Taiwan", "Estreito de Cook"], respostaCorreta: "Estreito de Ormuz" },
            { pergunta: "Qual é a capital do Marrocos?", opcoes: ["Casablanca", "Marrakech", "Rabat", "Fez"], respostaCorreta: "Rabat" },
            { pergunta: "Qual é o maior lago de água doce do mundo por área de superfície?", opcoes: ["Lago Vitória", "Lago Huron", "Lago Michigan", "Lago Superior"], respostaCorreta: "Lago Superior" }
        ]
    },
    futebol: {
        categoria: "Futebol",
        perguntas: [
            { pergunta: "Qual seleção venceu a Copa do Mundo FIFA de 1990 disputada na Itália?", opcoes: ["Alemanha Ocidental", "Argentina", "Itália", "Inglaterra"], respostaCorreta: "Alemanha Ocidental" },
            { pergunta: "Qual jogador é conhecido como o maior artilheiro da história do Real Madrid?", opcoes: ["Raúl González", "Karim Benzema", "Alfredo Di Stéfano", "Cristiano Ronaldo"], respostaCorreta: "Cristiano Ronaldo" },
            { pergunta: "Qual clube inglês conquistou a Tríplice Coroa (Premier League, FA Cup e Champions League) na temporada 1998–99?", opcoes: ["Liverpool", "Manchester United", "Arsenal", "Chelsea"], respostaCorreta: "Manchester United" },
            { pergunta: "Qual é o nome do estádio onde o Arsenal manda seus jogos em Londres?", opcoes: ["Stamford Bridge", "White Hart Lane", "Emirates Stadium", "Wembley"], respostaCorreta: "Emirates Stadium" },
            { pergunta: "Qual jogador brasileiro ganhou a Bola de Ouro em 2005?", opcoes: ["Ronaldinho Gaúcho", "Ronaldo Fenômeno", "Kaká", "Adriano"], respostaCorreta: "Ronaldinho Gaúcho" },
            { pergunta: "Quantos títulos da Liga dos Campeões da UEFA o AC Milan conquistou na história?", opcoes: ["5", "6", "8", "7"], respostaCorreta: "7" },
            { pergunta: "Qual seleção venceu a primeira edição da Liga das Nações da UEFA em 2019?", opcoes: ["Holanda", "Portugal", "França", "Espanha"], respostaCorreta: "Portugal" },
            { pergunta: "Quem foi o artilheiro da Copa do Mundo de 2014 realizada no Brasil?", opcoes: ["Thomas Müller", "Lionel Messi", "James Rodríguez", "Neymar"], respostaCorreta: "James Rodríguez" },
            { pergunta: "Qual clube brasileiro é conhecido pelo apelido de 'Galo'?", opcoes: ["Atlético Mineiro", "Cruzeiro", "América Mineiro", "Athletico Paranaense"], respostaCorreta: "Atlético Mineiro" },
            { pergunta: "Qual jogador norueguês quebrou o recorde de gols em uma única temporada da Premier League (36 gols em 2022–23)?", opcoes: ["Martin Ødegaard", "Ole Gunnar Solskjær", "Alexander Sørloth", "Erling Haaland"], respostaCorreta: "Erling Haaland" },
            { pergunta: "Qual seleção nacional é conhecida pelo apelido de 'La Celeste'?", opcoes: ["Argentina", "Uruguai", "Honduras", "Guatemala"], respostaCorreta: "Uruguai" },
            { pergunta: "Em qual país foi disputada a Copa do Mundo FIFA de 1970?", opcoes: ["Inglaterra", "Alemanha Ocidental", "México", "Argentina"], respostaCorreta: "México" },
            { pergunta: "Qual jogador italiano ficou marcado por perder o pênalti decisivo na final da Copa do Mundo de 1994 contra o Brasil?", opcoes: ["Roberto Baggio", "Franco Baresi", "Daniele Massaro", "Paolo Maldini"], respostaCorreta: "Roberto Baggio" },
            { pergunta: "Qual o nome do prêmio entregue ao artilheiro máximo das ligas nacionais europeias em uma temporada?", opcoes: ["Bola de Ouro", "Troféu Gerd Müller", "Prêmio Pichichi", "Chuteira de Ouro Europeia"], respostaCorreta: "Chuteira de Ouro Europeia" },
            { pergunta: "Qual clube espanhol tem o estádio Mestalla como sua casa?", opcoes: ["Sevilla", "Valencia", "Real Betis", "Villarreal"], respostaCorreta: "Valencia" },
            { pergunta: "Qual treinador comandou o Real Madrid na conquista de três títulos consecutivos da Champions League entre 2016 e 2018?", opcoes: ["Carlo Ancelotti", "José Mourinho", "Zinedine Zidane", "Vicente del Bosque"], respostaCorreta: "Zinedine Zidane" },
            { pergunta: "Qual jogador africano foi o único da história do continente a vencer a Bola de Ouro (em 1995)?", opcoes: ["George Weah", "Didier Drogba", "Samuel Eto'o", "Yaya Touré"], respostaCorreta: "George Weah" },
            { pergunta: "Qual seleção venceu a Copa do Mundo Feminina da FIFA de 2023?", opcoes: ["Inglaterra", "Estados Unidos", "Suécia", "Espanha"], respostaCorreta: "Espanha" },
            { pergunta: "Qual o tempo regulamentar de cada tempo da prorrogação em uma partida eliminatória de futebol?", opcoes: ["10 minutos", "15 minutos", "20 minutos", "30 minutos"], respostaCorreta: "15 minutos" },
            { pergunta: "Qual clube francês conquistou a Liga dos Campeões da UEFA em 1993, sendo o primeiro do país a vencer o torneio?", opcoes: ["Paris Saint-Germain", "AS Monaco", "Olympique de Marseille", "Olympique Lyonnais"], respostaCorreta: "Olympique de Marseille" },
            { pergunta: "Qual jogador holandês conquistou a Bola de Ouro três vezes (1988, 1989 e 1992)?", opcoes: ["Marco van Basten", "Johan Cruyff", "Ruud Gullit", "Frank Rijkaard"], respostaCorreta: "Marco van Basten" },
            { pergunta: "Qual clube brasileiro conquistou o Mundial de Clubes da FIFA em 2006 derrotando o Barcelona na final?", opcoes: ["São Paulo", "Grêmio", "Santos", "Internacional"], respostaCorreta: "Internacional" },
            { pergunta: "Qual seleção nacional é conhecida como 'Os Samurais Azuis'?", opcoes: ["Coreia do Sul", "Japão", "Austrália", "China"], respostaCorreta: "Japão" },
            { pergunta: "Qual jogador espanhol é o maior artilheiro da história da Seleção Espanhola masculina?", opcoes: ["Raúl González", "Fernando Torres", "David Villa", "Álvaro Morata"], respostaCorreta: "David Villa" },
            { pergunta: "Qual estádio inglês é tradicionalmente o palco das finais da Copa da Inglaterra (FA Cup) e dos jogos da seleção?", opcoes: ["Wembley", "Old Trafford", "Anfield", "Stamford Bridge"], respostaCorreta: "Wembley" },
            { pergunta: "Qual jogador alemão foi o capitão da seleção campeã do mundo em 2014?", opcoes: ["Bastian Schweinsteiger", "Manuel Neuer", "Miroslav Klose", "Philipp Lahm"], respostaCorreta: "Philipp Lahm" },
            { pergunta: "Qual clube português é conhecido como 'Os Dragões'?", opcoes: ["SL Benfica", "FC Porto", "Sporting CP", "SC Braga"], respostaCorreta: "FC Porto" },
            { pergunta: "Quantos jogadores no mínimo uma equipe precisa ter em campo para que uma partida oficial não seja encerrada por inferioridade numérica?", opcoes: ["6 jogadores", "8 jogadores", "7 jogadores", "9 jogadores"], respostaCorreta: "7 jogadores" },
            { pergunta: "Qual jogador argentino marcou o famoso 'Gol do Século' driblando metade do time da Inglaterra em 1986?", opcoes: ["Diego Maradona", "Lionel Messi", "Mario Kempes", "Jorge Valdano"], respostaCorreta: "Diego Maradona" },
            { pergunta: "Qual clube inglês conquistou a Tríplice Coroa na temporada 2022–23 sob o comando de Pep Guardiola?", opcoes: ["Liverpool", "Chelsea", "Arsenal", "Manchester City"], respostaCorreta: "Manchester City" },
            { pergunta: "Qual seleção conquistou a Copa América de 2015 e 2016 de forma consecutiva?", opcoes: ["Argentina", "Chile", "Brasil", "Uruguai"], respostaCorreta: "Chile" },
            { pergunta: "Qual o nome do troféu entregue ao melhor jogador jovem (sub-21) na cerimônia da Bola de Ouro?", opcoes: ["Prêmio Golden Boy", "Troféu Yashin", "Troféu Kopa", "Prêmio Puskás"], respostaCorreta: "Troféu Kopa" },
            { pergunta: "Qual goleiro soviético é o único da história da posição a ter vencido a Bola de Ouro (em 1963)?", opcoes: ["Lev Yashin", "Rinat Dasayev", "Dino Zoff", "Sepp Maier"], respostaCorreta: "Lev Yashin" },
            { pergunta: "Qual clube brasileiro tem como casa o Estádio Cícero Pompeu de Toledo (Morumbi)?", opcoes: ["Palmeiras", "Corinthians", "Santos", "São Paulo"], respostaCorreta: "São Paulo" },
            { pergunta: "Qual país sediou a Eurocopa de 2024?", opcoes: ["França", "Alemanha", "Inglaterra", "Espanha"], respostaCorreta: "Alemanha" },
            { pergunta: "Qual seleção venceu a Eurocopa de 2024?", opcoes: ["Inglaterra", "França", "Espanha", "Alemanha"], respostaCorreta: "Espanha" },
            { pergunta: "Qual jogador francês venceu a Bola de Ouro em 2022?", opcoes: ["Karim Benzema", "Kylian Mbappé", "Antoine Griezmann", "N'Golo Kanté"], respostaCorreta: "Karim Benzema" },
            { pergunta: "Qual o nome do clássico disputado entre AC Milan e Inter de Milão?", opcoes: ["Derby d'Italia", "Derby della Capitale", "Derby della Mole", "Derby della Madonnina"], respostaCorreta: "Derby della Madonnina" },
            { pergunta: "Qual jogador brasileiro é conhecido como 'O Baixinho' e foi o grande destaque da Copa de 1994?", opcoes: ["Bebeto", "Romário", "Edmundo", "Dunga"], respostaCorreta: "Romário" },
            { pergunta: "Qual seleção africana chegou às quartas de final da Copa do Mundo pela primeira vez na história do continente em 1990?", opcoes: ["Nigéria", "Senegal", "Camarões", "Gana"], respostaCorreta: "Camarões" },
            { pergunta: "Qual clube holandês conquistou três títulos consecutivos da Copa dos Campeões da Europa entre 1971 e 1973?", opcoes: ["Ajax", "PSV Eindhoven", "Feyenoord", "AZ Alkmaar"], respostaCorreta: "Ajax" },
            { pergunta: "Qual a altura oficial das traves de um gol de futebol?", opcoes: ["2,20 metros", "2,60 metros", "2,75 metros", "2,44 metros"], respostaCorreta: "2,44 metros" },
            { pergunta: "Qual a largura oficial entre os postes de um gol de futebol?", opcoes: ["6,50 metros", "7,32 metros", "8,00 metros", "8,50 metros"], respostaCorreta: "7,32 metros" },
            { pergunta: "Qual jogador português é o maior artilheiro da história das seleções nacionais masculinas?", opcoes: ["Eusébio", "Luís Figo", "Cristiano Ronaldo", "Pauleta"], respostaCorreta: "Cristiano Ronaldo" },
            { pergunta: "Qual clube brasileiro é conhecido como 'Cruzmaltino'?", opcoes: ["Vasco da Gama", "Botafogo", "Flamengo", "Fluminense"], respostaCorreta: "Vasco da Gama" },
            { pergunta: "Qual seleção venceu a Copa do Mundo de 1954 na Suíça, no jogo conhecido como 'O Milagre de Berna'?", opcoes: ["Hungria", "Áustria", "Uruguai", "Alemanha Ocidental"], respostaCorreta: "Alemanha Ocidental" },
            { pergunta: "Qual jogador galês ficou famoso por sua velocidade e por marcar um gol de bicicleta na final da Champions League de 2018?", opcoes: ["Ryan Giggs", "Gareth Bale", "Aaron Ramsey", "Ian Rush"], respostaCorreta: "Gareth Bale" },
            { pergunta: "Qual o nome da competição que reúne anualmente os campeões da Liga dos Campeões da UEFA e da UEFA Europa League?", opcoes: ["Mundial de Clubes", "Copa Intercontinental", "Supercopa da UEFA", "Community Shield"], respostaCorreta: "Supercopa da UEFA" },
            { pergunta: "Qual jogador costa-marfinense é um dos maiores ídolos da história do Chelsea FC?", opcoes: ["Didier Drogba", "Salomon Kalou", "Yaya Touré", "Gervinho"], respostaCorreta: "Didier Drogba" },
            { pergunta: "Qual seleção venceu a Copa América de 2024 disputada nos Estados Unidos?", opcoes: ["Colômbia", "Brasil", "Uruguai", "Argentina"], respostaCorreta: "Argentina" },
            { pergunta: "Qual seleção conquistou a primeira edição da Copa das Confederações da FIFA (antiga Copa Rei Fahd) em 1992?", opcoes: ["Brasil", "Argentina", "Arábia Saudita", "Estados Unidos"], respostaCorreta: "Argentina" },
            { pergunta: "Qual clube inglês é conhecido pelo apelido de 'The Blues'?", opcoes: ["Manchester City", "Everton", "Chelsea", "Leicester City"], respostaCorreta: "Chelsea" },
            { pergunta: "Qual jogador holandês ficou famoso pelo gol de voleio espetacular na final da Eurocopa de 1988?", opcoes: ["Marco van Basten", "Ruud Gullit", "Ronald Koeman", "Frank Rijkaard"], respostaCorreta: "Marco van Basten" },
            { pergunta: "Em qual país fica o estádio Signal Iduna Park?", opcoes: ["Áustria", "Suíça", "Holanda", "Alemanha"], respostaCorreta: "Alemanha" },
            { pergunta: "Qual seleção africana conquistou a medalha de ouro no futebol masculino nos Jogos Olímpicos de Atlanta 1996?", opcoes: ["Camarões", "Nigéria", "Gana", "Senegal"], respostaCorreta: "Nigéria" },
            { pergunta: "Qual clube espanhol conquistou seu primeiro título de La Liga na temporada 1999–2000?", opcoes: ["Villarreal", "Real Sociedad", "Deportivo La Coruña", "Sevilla"], respostaCorreta: "Deportivo La Coruña" },
            { pergunta: "Quem foi o treinador da seleção francesa na conquista da Copa do Mundo de 1998?", opcoes: ["Aimé Jacquet", "Didier Deschamps", "Laurent Blanc", "Raymond Domenech"], respostaCorreta: "Aimé Jacquet" },
            { pergunta: "Qual jogador argentino é o maior artilheiro da história do Manchester City?", opcoes: ["Carlos Tévez", "Pablo Zabaleta", "Julián Álvarez", "Sergio Agüero"], respostaCorreta: "Sergio Agüero" },
            { pergunta: "Qual clube brasileiro é conhecido como 'Leão da Ilha'?", opcoes: ["Vitória", "Sport Recife", "Fortaleza", "Avaí"], respostaCorreta: "Sport Recife" },
            { pergunta: "Quantos títulos da Copa do Mundo a seleção da Itália conquistou na história?", opcoes: ["2", "3", "4", "5"], respostaCorreta: "4" },
            { pergunta: "Qual jogador alemão marcou o gol da vitória na final da Copa do Mundo de 1990 contra a Argentina?", opcoes: ["Andreas Brehme", "Lothar Matthäus", "Jürgen Klinsmann", "Rudi Völler"], respostaCorreta: "Andreas Brehme" },
            { pergunta: "Qual o nome do estádio onde o Benfica manda seus jogos em Lisboa?", opcoes: ["Estádio José Alvalade", "Estádio do Dragão", "Estádio Nacional do Jamor", "Estádio da Luz"], respostaCorreta: "Estádio da Luz" },
            { pergunta: "Qual seleção conquistou a Copa do Mundo Feminina da FIFA de 2011?", opcoes: ["Estados Unidos", "Japão", "Alemanha", "Brasil"], respostaCorreta: "Japão" },
            { pergunta: "Qual jogador brasileiro ficou conhecido como 'O Doutor' e foi ídolo do Corinthians e da Seleção Brasileira?", opcoes: ["Rivellino", "Casagrande", "Sócrates", "Neto"], respostaCorreta: "Sócrates" },
            { pergunta: "Qual clube escocês venceu a Copa dos Campeões da Europa em 1967, tornando-se o primeiro clube britânico a conquistar o troféu?", opcoes: ["Celtic", "Rangers", "Aberdeen", "Hearts"], respostaCorreta: "Celtic" },
            { pergunta: "Qual o nome do torneio amistoso de pré-temporada organizado anualmente pelo Barcelona no Camp Nou?", opcoes: ["Troféu Santiago Bernabéu", "Troféu Teresa Herrera", "Copa Audi", "Troféu Joan Gamper"], respostaCorreta: "Troféu Joan Gamper" },
            { pergunta: "Qual jogador inglês venceu a Bola de Ouro em 2001?", opcoes: ["David Beckham", "Michael Owen", "Wayne Rooney", "Steven Gerrard"], respostaCorreta: "Michael Owen" },
            { pergunta: "Qual país sediou a Copa do Mundo FIFA de 1982?", opcoes: ["Argentina", "México", "Espanha", "Itália"], respostaCorreta: "Espanha" },
            { pergunta: "Qual clube brasileiro venceu a Copa Libertadores da América pela primeira vez em 2023?", opcoes: ["Fluminense", "Athletico Paranaense", "Botafogo", "Fortaleza"], respostaCorreta: "Fluminense" },
            { pergunta: "Qual jogador francês é o maior artilheiro da história do Arsenal FC?", opcoes: ["Patrick Vieira", "Robert Pirès", "Olivier Giroud", "Thierry Henry"], respostaCorreta: "Thierry Henry" },
            { pergunta: "Qual o nome da bola oficial da Copa do Mundo de 2010 na África do Sul?", opcoes: ["Teamgeist", "Jabulani", "Brazuca", "Telstar 18"], respostaCorreta: "Jabulani" },
            { pergunta: "Qual seleção europeia é conhecida como 'A Seleção das Quinas'?", opcoes: ["Espanha", "França", "Portugal", "Bélgica"], respostaCorreta: "Portugal" },
            { pergunta: "Qual jogador brasileiro conquistou a medalha de ouro olímpica em Tóquio 2020 e foi o artilheiro do torneio?", opcoes: ["Richarlison", "Antony", "Matheus Cunha", "Gabriel Martinelli"], respostaCorreta: "Richarlison" },
            { pergunta: "Qual clube alemão conquistou a Bundesliga de forma invicta na temporada 2023–24?", opcoes: ["Bayern de Munique", "Borussia Dortmund", "RB Leipzig", "Bayer Leverkusen"], respostaCorreta: "Bayer Leverkusen" },
            { pergunta: "Qual o nome do estádio da Juventus em Turim?", opcoes: ["San Siro", "Allianz Stadium", "Stadio Olimpico", "Stadio Artemio Franchi"], respostaCorreta: "Allianz Stadium" },
            { pergunta: "Qual jogador tcheco venceu a Bola de Ouro em 2003?", opcoes: ["Petr Čech", "Tomáš Rosický", "Pavel Nedvěd", "Milan Baroš"], respostaCorreta: "Pavel Nedvěd" },
            { pergunta: "Qual seleção venceu a Copa América de 2019 realizada no Brasil?", opcoes: ["Brasil", "Argentina", "Peru", "Chile"], respostaCorreta: "Brasil" },
            { pergunta: "Quantos minutos dura o intervalo regulamentar entre o primeiro e o segundo tempo de uma partida de futebol?", opcoes: ["10 minutos", "20 minutos", "25 minutos", "15 minutos"], respostaCorreta: "15 minutos" },
            { pergunta: "Qual clube inglês tem o estádio St James' Park como sua casa?", opcoes: ["Aston Villa", "Newcastle United", "West Ham United", "Leeds United"], respostaCorreta: "Newcastle United" },
            { pergunta: "Qual jogador dinamarquês foi o grande destaque do Manchester United nos anos 90 atuando como goleiro?", opcoes: ["Kasper Schmeichel", "Thomas Sørensen", "Peter Schmeichel", "Jesper Grønkjær"], respostaCorreta: "Peter Schmeichel" },
            { pergunta: "Qual seleção conquistou a Copa do Mundo Sub-20 da FIFA mais vezes na história?", opcoes: ["Argentina", "Brasil", "Portugal", "Espanha"], respostaCorreta: "Argentina" },
            { pergunta: "Qual jogador espanhol é famoso pelo apelido de 'El Niño'?", opcoes: ["David Villa", "Raúl González", "Cesc Fàbregas", "Fernando Torres"], respostaCorreta: "Fernando Torres" },
            { pergunta: "Qual clube argentino conquistou a Copa Libertadores da América em 2018 na final disputada em Madri?", opcoes: ["Boca Juniors", "River Plate", "Racing Club", "San Lorenzo"], respostaCorreta: "River Plate" },
            { pergunta: "Qual o nome da bola oficial da Copa do Mundo de 2014 no Brasil?", opcoes: ["Jabulani", "Al Rihla", "Brazuca", "Fevernova"], respostaCorreta: "Brazuca" },
            { pergunta: "Qual jogador português ficou conhecido como 'O Pantera Negra' e brilhou na Copa de 1966?", opcoes: ["Eusébio", "Luís Figo", "Rui Costa", "Paulo Futre"], respostaCorreta: "Eusébio" },
            { pergunta: "Qual clube brasileiro é conhecido como 'Raposa'?", opcoes: ["Atlético Mineiro", "Grêmio", "Coritiba", "Cruzeiro"], respostaCorreta: "Cruzeiro" },
            { pergunta: "Qual seleção venceu a primeira edição da Copa Ouro da CONCACAF em 1991?", opcoes: ["México", "Estados Unidos", "Canadá", "Costa Rica"], respostaCorreta: "Estados Unidos" },
            { pergunta: "Qual treinador escocês comandou o Manchester United por mais de 26 anos, conquistando 13 títulos da Premier League?", opcoes: ["Matt Busby", "Kenny Dalglish", "Alex Ferguson", "David Moyes"], respostaCorreta: "Alex Ferguson" },
            { pergunta: "Qual jogador sul-coreano se tornou capitão do Tottenham Hotspur e o primeiro asiático a ser artilheiro da Premier League?", opcoes: ["Son Heung-min", "Park Ji-sung", "Hwang Hee-chan", "Lee Kang-in"], respostaCorreta: "Son Heung-min" },
            { pergunta: "Qual clube italiano tem o apelido de 'I Rossoneri'?", opcoes: ["Inter de Milão", "Juventus", "AS Roma", "AC Milan"], respostaCorreta: "AC Milan" }
        ]
    },
    filmes: { // No HTML o value é "filmes", mas representa "Animais"
        categoria: "Animais",
        perguntas: [

            { pergunta: "Qual é o único pássaro conhecido por conseguir voar para trás?", opcoes: ["Andorinha", "Pardal", "Beija-flor", "Bem-te-vi"], respostaCorreta: "Beija-flor" },
            { pergunta: "Qual animal possui a língua de cor azul-escura ou arroxeada?", opcoes: ["Leão", "Zebra", "Hipopótamo", "Girafa"], respostaCorreta: "Girafa" },
            { pergunta: "Qual é o maior réptil vivo atualmente no planeta?", opcoes: ["Crocodilo-de-água-salgada", "Dragão-de-komodo", "Sucuri-verde", "Tartaruga-de-couro"], respostaCorreta: "Crocodilo-de-água-salgada" },
            { pergunta: "Quantos olhos possui uma abelha?", opcoes: ["2", "4", "8", "5"], respostaCorreta: "5" },
            { pergunta: "Qual animal marinho é famoso por o macho carregar os ovos e dar à luz os filhotes?", opcoes: ["Polvo", "Cavalo-marinho", "Estrela-do-mar", "Golfinho"], respostaCorreta: "Cavalo-marinho" },
            { pergunta: "Qual é o nome do grupo de leões que vivem juntos?", opcoes: ["Matilha", "Alcateia", "Manada", "Bando ou Alcateia de leões (Pride)"], respostaCorreta: "Bando ou Alcateia de leões (Pride)" },
            { pergunta: "Qual animal terrestre possui o maior cérebro em tamanho absoluto?", opcoes: ["Gorila", "Urso-polar", "Elefante-africano", "Girafa"], respostaCorreta: "Elefante-africano" },
            { pergunta: "Qual ave é conhecida por colocar seus ovos nos ninhos de outras aves para que elas os choquem?", opcoes: ["Coruja", "Pica-pau", "Gaivota", "Cuco"], respostaCorreta: "Cuco" },
            { pergunta: "Qual é a cor da pele de um urso-polar por baixo de sua pelagem branca?", opcoes: ["Preta", "Rosa", "Branca", "Cinza"], respostaCorreta: "Preta" },
            { pergunta: "Qual animal é o mais venenoso do mundo em termos de toxicidade letal (sapo-dourado ou água-viva-caixa)?", opcoes: ["Cobra-rei", "Vespa-do-mar (Água-viva-caixa)", "Viúva-negra", "Escorpião-amarelo"], respostaCorreta: "Vespa-do-mar (Água-viva-caixa)" },
            { pergunta: "Qual mamífero não possui cordas vocais e é praticamente mudo?", opcoes: ["Coelho", "Tamanduá", "Girafa", "Preá"], respostaCorreta: "Girafa" },
            { pergunta: "Qual é o nome da maior espécie de pinguim do mundo?", opcoes: ["Pinguim-rei", "Pinguim-de-magalhães", "Pinguim-azul", "Pinguim-imperador"], respostaCorreta: "Pinguim-imperador" },
            { pergunta: "Quantos joelhos possui um elefante?", opcoes: ["2", "Nenhum", "6", "4"], respostaCorreta: "4" },
            { pergunta: "Qual animal é famoso por dormir de cabeça para baixo pendurado pelos pés?", opcoes: ["Bicho-preguiça", "Morcego", "Coala", "Macaco-aranha"], respostaCorreta: "Morcego" },
            { pergunta: "Qual é o nome do maior roedor do mundo, nativo da América do Sul?", opcoes: ["Castor", "Porco-espinho", "Capivara", "Chinchila"], respostaCorreta: "Capivara" },
            { pergunta: "Qual peixe é capaz de produzir descargas elétricas fortes para se defender e caçar na Amazônia?", opcoes: ["Piranha", "Tucunaré", "Pirarucu", "Poraquê (Enguia-elétrica)"], respostaCorreta: "Poraquê (Enguia-elétrica)" },
            { pergunta: "Qual animal possui impressões digitais tão parecidas com as humanas que podem confundir análises forenses?", opcoes: ["Coala", "Chimpanzé", "Gorila", "Orangotango"], respostaCorreta: "Coala" },
            { pergunta: "Qual é o tempo aproximado que um bicho-preguiça leva para digerir uma única refeição de folhas?", opcoes: ["1 dia", "Até 1 mês", "3 dias", "12 horas"], respostaCorreta: "Até 1 mês" },
            { pergunta: "Qual animal marinho tem três corações e sangue azul devido à presença de cobre?", opcoes: ["Tubarão", "Polvo", "Baleia", "Foca"], respostaCorreta: "Polvo" },
            { pergunta: "Qual é a ave que põe o maior ovo do mundo?", opcoes: ["Ema", "Condor", "Cisne", "Avestruz"], respostaCorreta: "Avestruz" },
            { pergunta: "Qual animal é conhecido por construir teias de seda extremamente resistentes para capturar presas?", opcoes: ["Aranha", "Escorpião", "Bicho-da-seda", "Vespa"], respostaCorreta: "Aranha" },
            { pergunta: "Qual é o nome do pequeno mamífero africano famoso por ficar em pé vigiando predadores enquanto o grupo busca alimento?", opcoes: ["Mangusto", "Suricato", "Lêmure", "Fennec"], respostaCorreta: "Suricato" },
            { pergunta: "Qual tubarão é conhecido pelo formato achatado e largo da sua cabeça?", opcoes: ["Tubarão-tigre", "Tubarão-mako", "Tubarão-martelo", "Tubarão-lixa"], respostaCorreta: "Tubarão-martelo" },
            { pergunta: "Qual animal consegue girar a cabeça em até 270 graus sem se machucar?", opcoes: ["Águia", "Camaleão", "Flamingo", "Coruja"], respostaCorreta: "Coruja" },
            { pergunta: "Qual é a principal fonte de alimentação das baleias-azuis?", opcoes: ["Krill (pequenos crustáceos)", "Focas e pinguins", "Tubarões", "Algas marinhas"], respostaCorreta: "Krill (pequenos crustáceos)" },
            { pergunta: "Qual animal terrestre é o único que não consegue pular?", opcoes: ["Hipopótamo", "Elefante", "Rinoceronte", "Preguiça"], respostaCorreta: "Elefante" },
            { pergunta: "Qual é o nome da fase larval dos sapos e rãs que vive na água e respira por brânquias?", opcoes: ["Lagarta", "Girino", "Ninfa", "Pupa"], respostaCorreta: "Girino" },
            { pergunta: "Qual ave aquática adquire sua coloração rosa característica devido aos carotenoides presentes em sua dieta de camarões e algas?", opcoes: ["Garça", "Pelicano", "Íbis", "Flamingo"], respostaCorreta: "Flamingo" },
            { pergunta: "Qual é o maior lagarto vivo do mundo, encontrado em ilhas da Indonésia?", opcoes: ["Dragão-de-komodo", "Iguana-verde", "Monitor-do-nilo", "Camaleão-pantera"], respostaCorreta: "Dragão-de-komodo" },
            { pergunta: "Qual inseto é capaz de levantar até 50 vezes o próprio peso corporal?", opcoes: ["Abelha", "Formiga", "Gafanhoto", "Joaninha"], respostaCorreta: "Formiga" },
            { pergunta: "Qual mamífero marinho é considerado o maior predador com dentes do planeta?", opcoes: ["Orca", "Tubarão-branco", "Cachalote", "Leão-marinho"], respostaCorreta: "Cachalote" },
            { pergunta: "Qual animal é famoso por ter uma armadura natural feita de placas ósseas na pele?", opcoes: ["Ouriço", "Pangolim", "Tartaruga", "Tatu"], respostaCorreta: "Tatu" },
            { pergunta: "Qual é o nome do som característico emitido pelos golfinhos para navegar e localizar presas debaixo d'água?", opcoes: ["Sonar ou Ecolocalização", "Rugido", "Canto ultrassônico", "Zumbido"], respostaCorreta: "Sonar ou Ecolocalização" },
            { pergunta: "Qual animal é conhecido como o 'demônio' nativo da ilha da Tasmânia?", opcoes: ["Dingo", "Diabo-da-tasmânia", "Wombat", "Quokka"], respostaCorreta: "Diabo-da-tasmânia" },
            { pergunta: "Quantos braços (tentáculos) possui uma estrela-do-mar comum na maioria das espécies?", opcoes: ["4", "6", "5", "8"], respostaCorreta: "5" },
            { pergunta: "Qual animal africano é responsável pelo maior número de ataques fatais a humanos entre os grandes mamíferos do continente?", opcoes: ["Leão", "Leopardo", "Búfalo", "Hipopótamo"], respostaCorreta: "Hipopótamo" },
            { pergunta: "Qual é o nome da espécie de cobra venenosa famosa por abrir um 'capuz' no pescoço quando se sente ameaçada?", opcoes: ["Naja (Cobra-capelo)", "Cascavel", "Jararaca", "Mamba-negra"], respostaCorreta: "Naja (Cobra-capelo)" },
            { pergunta: "Qual ave noturna é símbolo tradicional da sabedoria?", opcoes: ["Corvo", "Coruja", "Falcão", "Morcego"], respostaCorreta: "Coruja" },
            { pergunta: "Qual animal possui o pelo mais denso de todo o reino animal, ajudando-o a sobreviver em águas geladas?", opcoes: ["Urso-polar", "Foca-harpia", "Lontra-marinha", "Castor"], respostaCorreta: "Lontra-marinha" },
            { pergunta: "Qual é o nome do grupo de peixes que nadam juntos em sincronia?", opcoes: ["Bando", "Manada", "Colônia", "Cardume"], respostaCorreta: "Cardume" },
            { pergunta: "Qual animal é famoso por fingir-se de morto (tanatose) como mecanismo de defesa contra predadores?", opcoes: ["Gambá", "Guaxinim", "Doninha", "Texugo"], respostaCorreta: "Gambá" },
            { pergunta: "Qual é a única espécie de urso nativa da América do Sul?", opcoes: ["Urso-pardo", "Urso-de-óculos (Urso-andino)", "Urso-negro", "Urso-malaio"], respostaCorreta: "Urso-de-óculos (Urso-andino)" },
            { pergunta: "Qual animal marinho possui presas longas que na verdade são dentes caninos que crescem continuamente?", opcoes: ["Foca", "Peixe-boi", "Morsa", "Narval"], respostaCorreta: "Morsa" },
            { pergunta: "Qual é o nome do inseto que produz luz própria através de um fenômeno químico chamado bioluminescência?", opcoes: ["Cigarra", "Libélula", "Louva-a-deus", "Vaga-lume (Pirilampo)"], respostaCorreta: "Vaga-lume (Pirilampo)" },
            { pergunta: "Qual animal australiano é famoso por ter uma expressão facial que parece estar sempre sorrindo?", opcoes: ["Quokka", "Coala", "Canguru", "Ornitorrinco"], respostaCorreta: "Quokka" },
            { pergunta: "Qual é o nome da baleia conhecida por ter um longo dente em espiral que parece o chifre de um unicórnio?", opcoes: ["Beluga", "Narval", "Cachalote", "Baleia-jubarte"], respostaCorreta: "Narval" },
            { pergunta: "Qual animal terrestre possui os maiores olhos de todos os mamíferos terrestres?", opcoes: ["Elefante", "Girafa", "Cavalo", "Leão"], respostaCorreta: "Cavalo" },
            { pergunta: "Qual é o nome do peixe de água doce da Amazônia considerado um dos maiores peixes com escamas do mundo?", opcoes: ["Tambaqui", "Dourado", "Surubim", "Pirarucu"], respostaCorreta: "Pirarucu" },
            { pergunta: "Qual animal é conhecido por ter listras pretas e brancas únicas, funcionando como uma impressão digital individual?", opcoes: ["Zebra", "Tigre", "Ocapi", "Hiena"], respostaCorreta: "Zebra" },
            { pergunta: "Qual anfíbio é famoso por possuir glândulas de veneno na pele e cores vibrantes na Amazônia?", opcoes: ["Sapo-cururu", "Sapo-boi", "Rã-ponta-de-flecha", "Salamandra"], respostaCorreta: "Rã-ponta-de-flecha" },
            { pergunta: "Qual é o nome do maior animal carnívoro terrestre existente atualmente?", opcoes: ["Leão", "Tigre-siberiano", "Urso-polar", "Urso-kodiak"], respostaCorreta: "Urso-polar" },
            { pergunta: "Qual ave de rapina é conhecida como a mais rápida do mundo em mergulho aéreo?", opcoes: ["Águia-real", "Gavião-real", "Coruja- snowy", "Falcão-peregrino"], respostaCorreta: "Falcão-peregrino" },
            { pergunta: "Qual animal marinho é conhecido por utilizar ferramentas, como pedras, para abrir conchas?", opcoes: ["Lontra-marinha", "Golfinho", "Polvo", "Foca-leopardo"], respostaCorreta: "Lontra-marinha" },
            { pergunta: "Quantos corações tem uma minhoca em seu sistema circulatório?", opcoes: ["1", "2", "5 pares (10 arcos aórticos)", "Nenhum"], respostaCorreta: "5 pares (10 arcos aórticos)" },
            { pergunta: "Qual é o nome do único mamífero voador verdadeiro?", opcoes: ["Esquilo-voador", "Lêmure-voador", "Morcego", "Pterodáctilo"], respostaCorreta: "Morcego" },
            { pergunta: "Qual animal é famoso por dormir erguido sobre uma perna só?", opcoes: ["Avestruz", "Cegonha", "Garça", "Flamingo"], respostaCorreta: "Flamingo" },
            { pergunta: "Qual é a espécie de cobra venenosa mais longa do mundo?", opcoes: ["Cobra-rei", "Cascavel", "Naja-indiana", "Mamba-negra"], respostaCorreta: "Cobra-rei" },
            { pergunta: "Qual animal terrestre possui o olfato mais apurado do planeta?", opcoes: ["Cão doméstico", "Elefante-africano", "Urso-pardo", "Porco"], respostaCorreta: "Elefante-africano" },
            { pergunta: "Qual é o nome do maior primata das Américas?", opcoes: ["Macaco-prego", "Bugio (Macaco-uivador)", "Aranha-marrom", "Sagui"], respostaCorreta: "Bugio (Macaco-uivador)" },
            { pergunta: "Qual animal marinho é conhecido por mudar de sexo durante a vida, dependendo da estrutura do grupo?", opcoes: ["Tubarão", "Polvo", "Baleia", "Peixe-palhaço"], respostaCorreta: "Peixe-palhaço" },
            { pergunta: "Qual é o tempo médio de gestação de um rato doméstico?", opcoes: ["10 dias", "21 dias", "45 dias", "3 meses"], respostaCorreta: "21 dias" },
            { pergunta: "Qual animal é conhecido popularmente como 'urso-de-água' por sua extrema resistência?", opcoes: ["Axolote", "Platelminto", "Nematódeo", "Tardígrado"], respostaCorreta: "Tardígrado" },
            { pergunta: "Qual ave australiana é a segunda maior ave do mundo em altura?", opcoes: ["Ema", "Casuar", "Avestruz", "Albatroz"], respostaCorreta: "Ema" },
            { pergunta: "Qual é o nome da fêmea do cavalo?", opcoes: ["Ovelha", "Égua", "Vaca", "Matriz"], respostaCorreta: "Égua" },
            { pergunta: "Qual animal possui o estômago dividido em quatro compartimentos (rúmen, retículo, omaso e abomaso)?", opcoes: ["Cavalo", "Coelho", "Bovino (Vaca)", "Porco"], respostaCorreta: "Bovino (Vaca)" },
            { pergunta: "Qual é o nome do maior marsupial carnívoro existente hoje?", opcoes: ["Lobo-marsupial", "Quoll", "Wombat", "Diabo-da-tasmânia"], respostaCorreta: "Diabo-da-tasmânia" },
            { pergunta: "Qual animal marinho possui tentáculos com células urticantes chamadas nematocistos?", opcoes: ["Água-viva", "Estrela-do-mar", "Ouriço-do-mar", "Esponja-do-mar"], respostaCorreta: "Água-viva" },
            { pergunta: "Qual é a cor predominante da pelagem de um filhote de panda-gigante ao nascer?", opcoes: ["Preta e branca", "Rosa (quase sem pelos e cego)", "Cinza escuro", "Totalmente branca"], respostaCorreta: "Rosa (quase sem pelos e cego)" },
            { pergunta: "Qual animal é capaz de enxergar luz ultravioleta, invisível para os olhos humanos?", opcoes: ["Gato", "Cachorro", "Abelha", "Cavalo"], respostaCorreta: "Abelha" },
            { pergunta: "Qual é o nome da maior espécie de cervo do mundo?", opcoes: ["Rena", "Cervo-vermelho", "Gamo", "Alce (Moose)"], respostaCorreta: "Alce (Moose)" },
            { pergunta: "Qual animal é conhecido por guardar água em casulos de muco debaixo da terra durante a seca?", opcoes: ["Sapo-estivador (Sapo-pulmonado)", "Tartaruga", "Iguana", "Escorpião"], respostaCorreta: "Sapo-estivador (Sapo-pulmonado)" },
            { pergunta: "Qual mamífero possui espinhos pontiagudos pelo corpo como defesa, mas não é um porco-espinho?", opcoes: ["Tatu", "Pangolim", "Ouriço-cacheiro", "Equidna"], respostaCorreta: "Equidna" },
            { pergunta: "Qual é o nome do filhote da baleia?", opcoes: ["Bezerro ou Baleote", "Pintinho", "Cachorrinho", "Filhote de tubarão"], respostaCorreta: "Bezerro ou Baleote" },
            { pergunta: "Qual animal terrestre é famoso por sua marcha ritmada e carregar a casa nas costas?", opcoes: ["Caracol terrestre", "Caranguejo-ermitão", "Ouriço", "Tartaruga"], respostaCorreta: "Tartaruga" },
            { pergunta: "Qual inseto é considerado o principal vetor da febre amarela silvestre nas florestas?", opcoes: ["Mosquitos Haemagogus e Sabethes", "Mosquito Aedes aegypti", "Pulga", "Carrapato"], respostaCorreta: "Mosquitos Haemagogus e Sabethes" },
            { pergunta: "Qual é o nome científico do cão doméstico?", opcoes: ["Felis catus", "Canis lupus familiaris", "Panthera leo", "Ursus arctos"], respostaCorreta: "Canis lupus familiaris" },
            { pergunta: "Qual animal marinho tem o hábito de inflar o corpo como uma bola cheia de espinhos quando ameaçado?", opcoes: ["Peixe-espada", "Enguia", "Tubarão-baleia", "Peixe-balão (Baiacu)"], respostaCorreta: "Peixe-balão (Baiacu)" },
            { pergunta: "Qual é a velocidade máxima aproximada que um guepardo pode atingir em curtas distâncias?", opcoes: ["60 km/h", "80 km/h", "100 a 120 km/h", "150 km/h"], respostaCorreta: "100 a 120 km/h" },
            { pergunta: "Qual ave australiana é conhecida por imitar com precisão quase perfeita sons artificiais como alarmes e serras?", opcoes: ["Ave-lira (Lyrebird)", "Kookaburra", "Cisne-negro", "Ema"], respostaCorreta: "Ave-lira (Lyrebird)" },
            { pergunta: "Qual é o nome do animal que possui uma tromba e presas de marfim, nativo das regiões frias extintas (e primo dos elefantes)?", opcoes: ["Rinoceronte-lanudo", "Mastodonte ou Mamute", "Tigre-dentes-de-sabre", "Preguiça-gigante"], respostaCorreta: "Mastodonte ou Mamute" },
            { pergunta: "Qual animal é conhecido por formar casais monogâmicos que duram por toda a vida?", opcoes: ["Leão", "Lobo-cinzento", "Cachorro", "Hamster"], respostaCorreta: "Lobo-cinzento" },
            { pergunta: "Qual é o nome do maior felino nativo da África?", opcoes: ["Leopardo", "Guepardo", "Serval", "Leão"], respostaCorreta: "Leão" },
            { pergunta: "Qual animal possui escamas feitas de queratina que se sobrepõem como telhas de uma casa?", opcoes: ["Pangolim", "Tatu", "Crocodilo", "Iguana"], respostaCorreta: "Pangolim" },
            { pergunta: "Qual é o nome do período em que os ursos reduzem o metabolismo durante o inverno?", opcoes: ["Migração", "Hibernação", "Metamorfose", "Estivação"], respostaCorreta: "Hibernação" },
            { pergunta: "Qual animal marinho é um parente próximo da lula e possui uma estrutura interna dura chamada osso-de-sépia?", opcoes: ["Polvo", "Nautilus", "Medusa", "Sépia (Choco)"], respostaCorreta: "Sépia (Choco)" },
            { pergunta: "Qual é o nome do maior morcego do mundo, popularmente conhecido como 'raposa-voadora'?", opcoes: ["Morcego-vampiro", "Raposa-voadora-de-chapéu-preto", "Morcego-fruteiro gigante", "Morcego-ferradura"], respostaCorreta: "Raposa-voadora-de-chapéu-preto" },
            { pergunta: "Qual animal utiliza um bico longo e curvo para sondar lodo e água em busca de pequenos crustáceos?", opcoes: ["Flamingo", "Pelicano", "Gaivota", "Íbis"], respostaCorreta: "Íbis" },
            { pergunta: "Qual é o nome da fêmea do leão?", opcoes: ["Leoa", "Tigresa", "Onça", "Pantera"], respostaCorreta: "Leoa" },
            { pergunta: "Qual animal possui o recorde de migração mais longa entre os mamíferos terrestres (como o caribu)?", opcoes: ["Gnu", "Caribu (Rena)", "Zebra", "Elefante"], respostaCorreta: "Caribu (Rena)" },
            { pergunta: "Qual é o nome do peixe conhecido por sua mandíbula proeminente e dentes afiados nas bacias sul-americanas?", opcoes: ["Tucunaré", "Dourado", "Traíra", "Piranha"], respostaCorreta: "Piranha" }

        ]
  
    },
    tecnologia: { // No HTML o value é "tecnologia", mas representa "Curiosidades"
        categoria: "Curiosidades",
        perguntas: [
            { pergunta: "Qual é o nome da linha imaginária que marca a transição de um dia civil para o seguinte no Oceano Pacífico?", opcoes: ["Linha Internacional de Data", "Meridiano de Greenwich", "Trópico de Câncer", "Equador"], respostaCorreta: "Linha Internacional de Data" },
            { pergunta: "Qual é o único metal que se encontra no estado líquido à temperatura ambiente padrão?", opcoes: ["Ferro", "Chumbo", "Cobre", "Mercúrio"], respostaCorreta: "Mercúrio" },
            { pergunta: "Quem escreveu a famosa obra literária 'A Divina Comédia' no início do século XIV?", opcoes: ["Giovanni Boccaccio", "Francesco Petrarca", "Dante Alighieri", "Maquiavel"], respostaCorreta: "Dante Alighieri" },
            { pergunta: "Qual é a unidade de medida padrão para frequência no Sistema Internacional?", opcoes: ["Watt", "Hertz", "Volt", "Joule"], respostaCorreta: "Hertz" },
            { pergunta: "Qual foi o primeiro ser vivo a orbitar a Terra (uma cadela lançada ao espaço em 1957)?", opcoes: ["Laika", "Albert II", "Baker", "Ham"], respostaCorreta: "Laika" },
            { pergunta: "Qual é o nome da camada da atmosfera terrestre onde se concentram as auroras boreais?", opcoes: ["Troposfera", "Estratosfera", "Mesosfera", "Termosfera / Ionosfera"], respostaCorreta: "Termosfera / Ionosfera" },
            { pergunta: "Qual civilização antiga desenvolveu o sistema de escrita cuneiforme em tabletes de argila?", opcoes: ["Egípcios", "Fenícios", "Sumérios (Mesopotâmia)", "Maias"], respostaCorreta: "Sumérios (Mesopotâmia)" },
            { pergunta: "Qual é o elemento químico mais leve de toda a tabela periódica?", opcoes: ["Hélio", "Hidrogênio", "Lítio", "Carbono"], respostaCorreta: "Hidrogênio" },
            { pergunta: "Qual é o nome do cientista que propôs as Três Leis do Movimento Planetário?", opcoes: ["Johannes Kepler", "Galileu Galilei", "Isaac Newton", "Copérnico"], respostaCorreta: "Johannes Kepler" },
            { pergunta: "Qual é o maior osso do corpo humano adulto?", opcoes: ["Úmero", "Tíbia", "Fíbula", "Fêmur"], respostaCorreta: "Fêmur" },
            { pergunta: "Qual é o nome do cientista que formulou a Teoria da Relatividade Geral?", opcoes: ["Isaac Newton", "Nikola Tesla", "Albert Einstein", "Stephen Hawking"], respostaCorreta: "Albert Einstein" },
            { pergunta: "Qual é o elemento químico cujo símbolo é 'Au' na tabela periódica?", opcoes: ["Prata", "Ouro", "Alumínio", "Argônio"], respostaCorreta: "Ouro" },
            { pergunta: "Em que ano ocorreu a queda do Muro de Berlim?", opcoes: ["1989", "1987", "1991", "1993"], respostaCorreta: "1989" },
            { pergunta: "Qual é o nome do telescópio espacial lançado pela NASA em 1990 que revolucionou a astronomia?", opcoes: ["James Webb", "Kepler", "Spitzer", "Hubble"], respostaCorreta: "Hubble" },
            { pergunta: "Quem foi o primeiro ser humano a viajar para o espaço em 1961?", opcoes: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"], respostaCorreta: "Yuri Gagarin" },
            { pergunta: "Qual é a capital da Austrália, frequentemente confundida com Sydney ou Melbourne?", opcoes: ["Brisbane", "Canberra", "Perth", "Adelaide"], respostaCorreta: "Canberra" },
            { pergunta: "Qual é o nome da substância que dá a coloração verde às plantas e é essencial para a fotossíntese?", opcoes: ["Clorofila", "Caroteno", "Xantofila", "Antocianina"], respostaCorreta: "Clorofila" },
            { pergunta: "Qual foi o império que construiu a famosa cidade de Machu Picchu nos Andes peruanos?", opcoes: ["Asteca", "Maias", "Olmeca", "Inca"], respostaCorreta: "Inca" },
            { pergunta: "Qual é a unidade de medida padrão de intensidade de corrente elétrica no Sistema Internacional?", opcoes: ["Volt", "Ohm", "Ampère", "Watt"], respostaCorreta: "Ampère" },
            { pergunta: "Qual é o nome do processo físico em que um sólido passa diretamente para o estado gasoso sem virar líquido?", opcoes: ["Fusão", "Sublimação", "Condensação", "Vaporação"], respostaCorreta: "Sublimação" },
            { pergunta: "Quem pintou o famoso afresco 'A Criação de Adão' no teto da Capela Sistina?", opcoes: ["Michelangelo Buonarroti", "Leonardo da Vinci", "Rafael Sanzio", "Donatello"], respostaCorreta: "Michelangelo Buonarroti" },
            { pergunta: "Qual é o gás mais abundante na atmosfera da Terra?", opcoes: ["Oxigênio", "Dióxido de Carbono", "Argônio", "Nitrogênio"], respostaCorreta: "Nitrogênio" },
            { pergunta: "Em que ano o homem pisou na Lua pela primeira vez na missão Apollo 11?", opcoes: ["1967", "1971", "1969", "1973"], respostaCorreta: "1969" },
            { pergunta: "Qual é o nome da partícula subatômica com carga elétrica negativa?", opcoes: ["Próton", "Elétron", "Nêutron", "Positrom"], respostaCorreta: "Elétron" },
            { pergunta: "Qual é o idioma oficial com o maior número de falantes Nativos no mundo?", opcoes: ["Mandarim", "Inglês", "Espanhol", "Hindi"], respostaCorreta: "Mandarim" },
            { pergunta: "Qual foi o físico responsável por formular as leis clássicas da gravitação universal?", opcoes: ["Galileu Galilei", "Albert Einstein", "Michael Faraday", "Isaac Newton"], respostaCorreta: "Isaac Newton" },
            { pergunta: "Qual é o nome do oceano que possui a maior profundidade registrada na Terra (Fossa das Marianas)?", opcoes: ["Oceano Atlântico", "Oceano Índico", "Oceano Pacífico", "Oceano Ártico"], respostaCorreta: "Oceano Pacífico" },
            { pergunta: "Quem escreveu a famosa peça teatral 'Romeu e Julieta'?", opcoes: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Oscar Wilde"], respostaCorreta: "William Shakespeare" },
            { pergunta: "Qual é o nome da camada mais externa da atmosfera da Terra?", opcoes: ["Exosfera", "Estratosfera", "Troposfera", "Mesosfera"], respostaCorreta: "Exosfera" },
            { pergunta: "Qual é o metal mais abundante na crosta terrestre?", opcoes: ["Ferro", "Cobre", "Ouro", "Alumínio"], respostaCorreta: "Alumínio" },
            { pergunta: "Qual civilização antiga construiu as pirâmides de Gizé?", opcoes: ["Romanos", "Gregos", "Egípcios", "Mesopotâmios"], respostaCorreta: "Egípcios" },
            { pergunta: "Qual é a velocidade aproximada da luz no vácuo?", opcoes: ["150.000 km/s", "300.000 km/s", "1.080.000 km/s", "3.000 km/s"], respostaCorreta: "300.000 km/s" },
            { pergunta: "Qual é o nome do instrumento óptico usado para observar corpos celestes distantes?", opcoes: ["Telescópio", "Microscópio", "Periscópio", "Estetoscópio"], respostaCorreta: "Telescópio" },
            { pergunta: "Qual é o menor osso do corpo humano, localizado dentro do ouvido?", opcoes: ["Bigorna", "Martelo", "Fêmur", "Estribo"], respostaCorreta: "Estribo" },
            { pergunta: "Qual é o nome do rio histórico que banhava o Antigo Egito e permitiu o desenvolvimento da sua civilização?", opcoes: ["Rio Tigre", "Rio Eufrates", "Rio Nilo", "Rio Jordão"], respostaCorreta: "Rio Nilo" },
            { pergunta: "Quem foi o criador da teoria da evolução através da seleção natural?", opcoes: ["Gregor Mendel", "Charles Darwin", "Jean-Baptiste Lamarck", "Louis Pasteur"], respostaCorreta: "Charles Darwin" },
            { pergunta: "Qual é o nome do ponto mais alto da superfície terrestre acima do nível do mar?", opcoes: ["Monte Everest", "Monte K2", "Monte Kilimanjaro", "Monte Aconcágua"], respostaCorreta: "Monte Everest" },
            { pergunta: "Qual é o principal componente químico do vidro comum?", opcoes: ["Carbonato de Cálcio", "Óxido de Ferro", "Cloreto de Sódio", "Sílica (Dióxido de Silício)"], respostaCorreta: "Sílica (Dióxido de Silício)" },
            { pergunta: "Qual foi o primeiro navegador europeu a alcançar a Índia por via marítima contornando a África?", opcoes: ["Cristovão Colombo", "Pedro Álvares Cabral", "Vasco da Gama", "Fernão de Magalhães"], respostaCorreta: "Vasco da Gama" },
            { pergunta: "Qual é o nome da escala numérica usada para medir a intensidade de terremotos?", opcoes: ["Escala Fahrenheit", "Escala Richter", "Escala Celsius", "Escala Beaufort"], respostaCorreta: "Escala Richter" },
            { pergunta: "Qual é o nome da galáxia espiral onde se localiza o nosso Sistema Solar?", opcoes: ["Via Láctea", "Andrômeda", "Galáxia do Triângulo", "Nuvem de Magalhães"], respostaCorreta: "Via Láctea" },
            { pergunta: "Quem pintou o famoso quadro 'Mona Lisa' no início do século XVI?", opcoes: ["Vincent van Gogh", "Pablo Picasso", "Claude Monet", "Leonardo da Vinci"], respostaCorreta: "Leonardo da Vinci" },
            { pergunta: "Qual é o nome do ácido presente no estômago humano que auxilia na digestão dos alimentos?", opcoes: ["Ácido Sulfúrico", "Ácido Acético", "Ácido Clorídrico", "Ácido Nítrico"], respostaCorreta: "Ácido Clorídrico" },
            { pergunta: "Em que país nasceu o famoso físico Albert Einstein?", opcoes: ["Estados Unidos", "Alemanha", "Suíça", "Áustria"], respostaCorreta: "Alemanha" },
            { pergunta: "Qual é o nome do estreito que separa o continente americano do continente asiático?", opcoes: ["Estreito de Bering", "Estreito de Gibraltar", "Estreito de Malaca", "Estreito de Magalhães"], respostaCorreta: "Estreito de Bering" },
            { pergunta: "Qual é a unidade padrão de medida de pressão no Sistema Internacional?", opcoes: ["Joule", "Newton", "Watt", "Pascal"], respostaCorreta: "Pascal" },
            { pergunta: "Qual império histórico foi governado por Júlio César e Augusto?", opcoes: ["Império Persa", "Império Otomano", "Império Romano", "Império Bizantino"], respostaCorreta: "Império Romano" },
            { pergunta: "Qual é o nome do cientista que descobriu a penicilina, o primeiro antibiótico do mundo?", opcoes: ["Louis Pasteur", "Alexander Fleming", "Marie Curie", "Edward Jenner"], respostaCorreta: "Alexander Fleming" },
            { pergunta: "Qual é o nome da linha imaginária horizontal que divide a Terra em hemisfério Norte e hemisfério Sul?", opcoes: ["Linha do Equador", "Meridiano de Greenwich", "Trópico de Câncer", "Trópico de Capricórnio"], respostaCorreta: "Linha do Equador" },
            { pergunta: "Qual é o maior planeta do nosso Sistema Solar?", opcoes: ["Saturno", "Netuno", "Urano", "Júpiter"], respostaCorreta: "Júpiter" },
            { pergunta: "Quem escreveu o clássico romance brasileiro 'Dom Casmurro'?", opcoes: ["José de Alencar", "Lima Barreto", "Machado de Assis", "Olavo Bilac"], respostaCorreta: "Machado de Assis" },
            { pergunta: "Qual é o nome do processo biológico pelo qual as plantas produzem seu próprio alimento usando luz solar?", opcoes: ["Respiração celular", "Fotossíntese", "Fermentação", "Transpiração"], respostaCorreta: "Fotossíntese" },
            { pergunta: "Qual é o elemento químico com símbolo 'Na' na tabela periódica?", opcoes: ["Sódio", "Cobre", "Nitrogênio", "Níquel"], respostaCorreta: "Sódio" },
            { pergunta: "Qual foi o local onde ocorreu o primeiro lançamento bem-sucedido de um foguete tripulado ao espaço (Vostok 1)?", opcoes: ["Estados Unidos", "França", "China", "União Soviética"], respostaCorreta: "União Soviética" },
            { pergunta: "Qual é o nome do tratado internacional assinado em 1919 que encerrou oficialmente a Primeira Guerra Mundial?", opcoes: ["Tratado de Tordesilhas", "Tratado de Viena", "Tratado de Versalhes", "Tratado de Paris"], respostaCorreta: "Tratado de Versalhes" },
            { pergunta: "Qual é o nome do cientista polonês que propôs o modelo heliocêntrico do sistema solar?", opcoes: ["Johannes Kepler", "Nicolau Copérnico", "Galileu Galilei", "Isaac Newton"], respostaCorreta: "Nicolau Copérnico" },
            { pergunta: "Qual é o órgão responsável pela desintoxicação do sangue e produção de bile no corpo humano?", opcoes: ["Fígado", "Rim", "Coração", "Pâncreas"], respostaCorreta: "Fígado" },
            { pergunta: "Qual é o nome da substância mineral mais dura encontrada na natureza?", opcoes: ["Quartzo", "Topázio", "Corindon", "Diamante"], respostaCorreta: "Diamante" },
            { pergunta: "Em que ano a Declaração Universal dos Direitos Humanos foi adotada pela ONU?", opcoes: ["1945", "1950", "1948", "1952"], respostaCorreta: "1948" },
            { pergunta: "Qual é o nome do cientista que formulou as Leis da Genética baseando-se em experimentos com ervilhas?", opcoes: ["Charles Darwin", "Gregor Mendel", "Watson e Crick", "Louis Pasteur"], respostaCorreta: "Gregor Mendel" },
            { pergunta: "Qual é o país de origem da filosofia ocidental, onde nasceram Sócrates, Platão e Aristóteles?", opcoes: ["Grécia", "Itália", "Egito", "França"], respostaCorreta: "Grécia" },
            { pergunta: "Qual é a unidade básica de medida de energia no Sistema Internacional?", opcoes: ["Watt", "Volt", "Ampère", "Joule"], respostaCorreta: "Joule" },
            { pergunta: "Qual é o nome do oceano situado entre as Américas, a Europa e a África?", opcoes: ["Oceano Pacífico", "Oceano Índico", "Oceano Atlântico", "Oceano Ártico"], respostaCorreta: "Oceano Atlântico" },
            { pergunta: "Quem foi a primeira mulher a ganhar um Prêmio Nobel (em Física e depois em Química)?", opcoes: ["Rosalind Franklin", "Marie Curie", "Ada Lovelace", "Lise Meitner"], respostaCorreta: "Marie Curie" },
            { pergunta: "Qual é o nome da camada de gás na atmosfera que protege a Terra contra os raios ultravioleta do Sol?", opcoes: ["Camada de Ozônio", "Ionossfera", "Troposfera", "Magnetosfera"], respostaCorreta: "Camada de Ozônio" },
            { pergunta: "Qual civilização pré-colombiana construiu o famoso calendário cíclico de pedra associado ao suposto fim do mundo em 2012?", opcoes: ["Incas", "Astecas", "Toltecas", "Maias"], respostaCorreta: "Maias" },
            { pergunta: "Qual é o nome do cientista que inventou a lâmpada incandescente comercializável e o fonógrafo?", opcoes: ["Nikola Tesla", "Alexander Graham Bell", "Thomas Edison", "Guglielmo Marconi"], respostaCorreta: "Thomas Edison" },
            { pergunta: "Qual é o elemento químico cujo símbolo é 'Fe' na tabela periódica?", opcoes: ["Flúor", "Ferro", "Fósforo", "Frâncio"], respostaCorreta: "Ferro" },
            { pergunta: "Qual é o nome do mar interior localizado entre a Europa oriental e a Ásia ocidental, famoso por suas águas escuras?", opcoes: ["Mar Negro", "Mar Vermelho", "Mar Cáspio", "Mar Morto"], respostaCorreta: "Mar Negro" },
            { pergunta: "Quem escreveu o clássico épico grego 'A Odisseia'?", opcoes: ["Sófocles", "Platão", "Eurípides", "Homero"], respostaCorreta: "Homero" },
            { pergunta: "Qual é o planeta mais próximo do Sol no nosso Sistema Solar?", opcoes: ["Vênus", "Marte", "Mercúrio", "Terra"], respostaCorreta: "Mercúrio" },
            { pergunta: "Qual é o nome do famoso motorista cujo assassinato em Sarajevo em 1914 despoletou a Primeira Guerra Mundial?", opcoes: ["Kaiser Wilhelm II", "Arquiduque Francisco Fernando", "Tsar Nicolau II", "Conde Cavour"], respostaCorreta: "Arquiduque Francisco Fernando" },
            { pergunta: "Qual é a unidade de medida de resistência elétrica no Sistema Internacional?", opcoes: ["Ohm", "Volt", "Ampère", "Watt"], respostaCorreta: "Ohm" },
            { pergunta: "Qual foi o cientista que propôs a Teoria da Relatividade Restrita em 1905?", opcoes: ["Isaac Newton", "Max Planck", "Niels Bohr", "Albert Einstein"], respostaCorreta: "Albert Einstein" },
            { pergunta: "Qual é o nome da maior lua do planeta Saturno?", opcoes: ["Europa", "Ganimedes", "Titã", "Calisto"], respostaCorreta: "Titã" },
            { pergunta: "Quem foi o líder do movimento de independência da Índia baseado na resistência pacífica (Satyagraha)?", opcoes: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhas Chandra Bose", "Indira Gandhi"], respostaCorreta: "Mahatma Gandhi" },
            { pergunta: "Qual é o nome do processo de divisão celular que resulta na formação de células sexuais (gametas) com metade dos cromossomos?", opcoes: ["Meiose", "Mitose", "Citozine", "Osmose"], respostaCorreta: "Meiose" },
            { pergunta: "Qual é o nome da estrutura arquitetônica em forma de anfiteatro construída em Roma antiga para espetáculos públicos?", opcoes: ["Panteão", "Fórum Romano", "Circo Máximo", "Coliseu"], respostaCorreta: "Coliseu" },
            { pergunta: "Qual é o gás nobre mais leve e o segundo elemento mais abundante no universo?", opcoes: ["Neônio", "Argônio", "Hélio", "Xenônio"], respostaCorreta: "Hélio" },
            { pergunta: "Quem descobriu a penicilina em 1928?", opcoes: ["Louis Pasteur", "Alexander Fleming", "Robert Koch", "Jonas Salk"], respostaCorreta: "Alexander Fleming" },
            { pergunta: "Qual é o nome da capital da Ucrânia?", opcoes: ["Kiev", "Moscou", "Minsk", "Varsóvia"], respostaCorreta: "Kiev" },
            { pergunta: "Qual é o maior deserto de sal contínuo do mundo, localizado na Bolívia?", opcoes: ["Deserto do Atacama", "Deserto de Gobi", "Salinas Grandes", "Salar de Uyuni"], respostaCorreta: "Salar de Uyuni" },
            { pergunta: "Qual foi o inventor creditado com a patente do primeiro telefone prático?", opcoes: ["Thomas Edison", "Nikola Tesla", "Alexander Graham Bell", "Antonio Meucci"], respostaCorreta: "Alexander Graham Bell" },
            { pergunta: "Qual é o nome da substância química responsável pela transmissão de impulsos nervosos entre neurônios?", opcoes: ["Hormônio", "Neurotransmissor", "Enzima", "Anticorpo"], respostaCorreta: "Neurotransmissor" },
            { pergunta: "Qual é o nome da revolução ocorrida no final do século XVIII que transformou os métodos de produção artesanal em industriais?", opcoes: ["Revolução Industrial", "Revolução Francesa", "Revolução Russa", "Revolução Científica"], respostaCorreta: "Revolução Industrial" },
            { pergunta: "Qual é o elemento químico de símbolo 'Ag' na tabela periódica?", opcoes: ["Ouro", "Cobre", "Argônio", "Prata"], respostaCorreta: "Prata" },
            { pergunta: "Qual é o nome do físico dinamarquês que propôs o modelo atômico com órbitas quantizadas para os elétrons?", opcoes: ["Ernest Rutherford", "J.J. Thomson", "Niels Bohr", "John Dalton"], respostaCorreta: "Niels Bohr" },
            { pergunta: "Qual é a montanha mais alta localizada inteiramente fora do continente asiático?", opcoes: ["Monte Denali", "Monte Aconcágua", "Monte Kilimanjaro", "Monte Elbrus"], respostaCorreta: "Monte Aconcágua" },
            { pergunta: "Quem escreveu a famosa obra de filosofia política 'O Príncipe' no século XVI?", opcoes: ["Nicolau Maquiavel", "Thomas Hobbes", "John Locke", "Jean-Jacques Rousseau"], respostaCorreta: "Nicolau Maquiavel" },
            { pergunta: "Qual é o nome da menor partícula de um elemento químico que ainda mantém as propriedades desse elemento?", opcoes: ["Molécula", "Elétron", "Íon", "Átomo"], respostaCorreta: "Átomo" }
        ]
    }
};

// ==========================================
// 2. VARIÁVEIS DE CONTROLE DO JOGO
// ==========================================
let perguntasAtuais = [];
let indiceAtual = 0;
let pontuacao = 0;
let respondeu = false;

// ==========================================
// 3. ELEMENTOS DO HTML (DOM)
// ==========================================
const selectCategoria = document.getElementById("categorias");
const elQuestao = document.getElementById("questao");
const botoesOpcoes = document.querySelectorAll(".op");
const elFeedback = document.getElementById("feedback");
const elPontuacao = document.querySelectorAll("#ponto p")[1];

// Ícones de atalho alinhados com as chaves do bancoDeDados
const iconesCategorias = {
    fa: "mundo",
    fe: "futebol",
    fi: "filmes",
    fo: "tecnologia"
};

// ==========================================
// 4. INICIALIZAÇÃO E EVENTOS
// ==========================================
window.onload = () => {
    elQuestao.textContent = "Escolhe uma categoria acima para começar!";
    desativarBotoes(true);

    // Adiciona clique nos botões A, B, C, D
    botoesOpcoes.forEach((botao) => {
        botao.addEventListener("click", () => verificarResposta(botao));
    });

    // Adiciona clique nos ícones do cabeçalho
    Object.keys(iconesCategorias).forEach((idIcone) => {
        const icone = document.getElementById(idIcone);
        if (icone) {
            icone.style.cursor = "pointer";
            icone.addEventListener("click", () => {
                selectCategoria.value = iconesCategorias[idIcone];
                escolherCategoria();
            });
        }
    });
};

// ==========================================
// 5. FUNÇÕES PRINCIPAIS DO QUIZ
// ==========================================
function escolherCategoria() {
    const valorSelecionado = selectCategoria.value.trim().toLowerCase();

    if (!valorSelecionado || !bancoDeDados[valorSelecionado]) {
        elQuestao.textContent = "Escolhe uma categoria válida acima para começar!";
        desativarBotoes(true);
        return;
    }

    perguntasAtuais = embaralharArray([...bancoDeDados[valorSelecionado].perguntas]);
    indiceAtual = 0;
    pontuacao = 0;
    atualizarPlacar();
    carregarPergunta();
}

function carregarPergunta() {
    respondeu = false;
    elFeedback.textContent = "Escolhe uma opção...";
    elFeedback.style.color = "inherit";

    const questaoObj = perguntasAtuais[indiceAtual];
    elQuestao.textContent = `${indiceAtual + 1}. ${questaoObj.pergunta}`;

    const letras = ["A", "B", "C", "D"];

    botoesOpcoes.forEach((botao, index) => {
        botao.style.backgroundColor = "";
        botao.style.color = "";
        botao.disabled = false;

        const textoOpcao = questaoObj.opcoes[index];
        botao.textContent = `${letras[index]}) ${textoOpcao}`;
        botao.dataset.valor = textoOpcao;
    });
}

function verificarResposta(botaoClicado) {
    if (respondeu) return;
    respondeu = true;

    const respostaEscolhida = botaoClicado.dataset.valor;
    const respostaCerta = perguntasAtuais[indiceAtual].respostaCorreta;

    if (respostaEscolhida === respostaCerta) {
        pontuacao += 10;
        atualizarPlacar();
        botaoClicado.style.backgroundColor = "#28a745";
        botaoClicado.style.color = "#ffffff";
        elFeedback.textContent = "✅ Resposta Certa! +10 pontos";
        elFeedback.style.color = "#28a745";
    } else {
        botaoClicado.style.backgroundColor = "#dc3545";
        botaoClicado.style.color = "#ffffff";
        elFeedback.textContent = `❌ Errado! A resposta certa era: ${respostaCerta}`;
        elFeedback.style.color = "#dc3545";

        botoesOpcoes.forEach((btn) => {
            if (btn.dataset.valor === respostaCerta) {
                btn.style.backgroundColor = "#28a745";
                btn.style.color = "#ffffff";
            }
        });
    }

    desativarBotoes(true);
}

function proximo() {
    if (perguntasAtuais.length === 0) {
        elFeedback.textContent = "⚠️ Escolhe primeiro uma categoria!";
        return;
    }

    if (!respondeu) {
        elFeedback.textContent = "⚠️ Responde à pergunta atual antes de avançar!";
        return;
    }

    indiceAtual++;

    if (indiceAtual < perguntasAtuais.length) {
        carregarPergunta();
    } else {
        finalizarQuiz();
    }
}

function finalizarQuiz() {
    elQuestao.textContent = `🎉 Fim do Quiz! Fizeste ${pontuacao} pontos de ${perguntasAtuais.length * 10} possíveis.`;
    elFeedback.textContent = "Escolhe outra categoria no menu acima para jogar novamente!";
    elFeedback.style.color = "inherit";
    desativarBotoes(true);
}

// ==========================================
// 6. FUNÇÕES AUXILIARES
// ==========================================
function atualizarPlacar() {
    if (elPontuacao) {
        elPontuacao.textContent = pontuacao;
    }
}

function desativarBotoes(estado) {
    botoesOpcoes.forEach((botao) => {
        botao.disabled = estado;
    });
}

function embaralharArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}