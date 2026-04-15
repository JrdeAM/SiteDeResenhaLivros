import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SheetComponent } from '../sheet/sheet.component';

@Component({
  selector: 'app-book',
  standalone: true,
  imports: [SheetComponent],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss'
})
export class BookComponent {
  bookId = 0;

bookList = [
  {
    id: 1,
    title: "Dom Casmurro",
    author: "Machado de Assis",
    desc: "Um clássico da literatura brasileira que explora ciúmes, memória e traição.",
    img: "assets/Dom_Casmurro.jpg",
    rating: 4.2,
    genre: "Romance",
    year: 1899,
    pages: 256,
    review: `<p>Dom Casmurro é uma das obras mais complexas da literatura brasileira, não pela história em si, mas pela forma como ela é contada. O livro acompanha Bentinho, já adulto, relembrando sua juventude e sua relação com Capitu.</p>

<p>A narrativa é construída a partir da memória, e isso muda tudo. Não temos um narrador confiável — temos um homem tentando convencer o leitor da sua versão. Isso faz com que cada detalhe precise ser interpretado com cuidado.</p>

<p>O tema central gira em torno do ciúme e da dúvida. Bentinho acredita que foi traído por Capitu, mas nunca há uma confirmação concreta. O leitor fica preso nessa incerteza, analisando comportamentos, falas e até silêncios.</p>

<p>Além disso, o livro também aborda:</p>

<ul>
  <li>Pressão social e religiosa</li>
  <li>Construção da identidade</li>
  <li>Manipulação da narrativa</li>
</ul>

<p>O grande ponto da obra não é descobrir a verdade, mas entender como a dúvida é construída.</p>

<p class="titulo-trecho">Trechos marcantes</p>

<p class="frase">“Capitu tinha olhos de ressaca.”</p>

<p>Esse é um dos trechos mais famosos da literatura brasileira...</p>

<p class="frase">“Não consultes dicionários...”</p>

<p>Aqui, Bentinho já mostra que controla a narrativa...</p>`,
  },
  {
    id: 2,
    title: "O Senhor dos Anéis",
    author: "J.R.R. Tolkien",
    desc: "Uma jornada épica em um mundo de fantasia para destruir um anel poderoso.",
    img: "assets/senhorDosAneis.webp",
    rating: 4.9,
    genre: "Fantasia",
    year: 1954,
    pages: 1216,
    review: `<p>O Senhor dos Anéis é uma das obras mais grandiosas da literatura fantástica, conhecida principalmente pela construção extremamente detalhada de seu universo e pela profundidade dos personagens. Criado por J.R.R. Tolkien, o livro apresenta a Terra Média, um mundo rico em história, cultura, línguas e mitologia própria.</p>

<p>A narrativa acompanha Frodo Bolseiro e seus companheiros em uma missão perigosa: destruir o Um Anel, um objeto de poder absoluto capaz de corromper qualquer um que o possua. Ao longo da jornada, o leitor é conduzido por batalhas épicas, cenários marcantes e encontros que moldam o destino de todos os envolvidos.</p>

<p>Mais do que uma simples história de aventura, a obra aborda temas profundos como amizade, coragem, sacrifício e a constante luta entre o bem e o mal. O Anel simboliza o poder e sua capacidade de corromper, mostrando que até os mais fortes podem sucumbir diante dele.</p>

<p>Além disso, o livro também se destaca por:</p>

<ul>
  <li>Construção detalhada e realista do mundo (Terra Média)</li>
  <li>Personagens complexos e bem desenvolvidos</li>
  <li>Conflitos morais e emocionais profundos</li>
  <li>Temas universais como poder, corrupção e esperança</li>
</ul>

<p>Mesmo sendo uma leitura extensa, a jornada se torna significativa a cada etapa, mostrando que não é apenas o destino final que importa, mas tudo o que é vivido ao longo do caminho.</p>

<p class="titulo-trecho">Trechos marcantes</p>

<p class="frase">“Um Anel para a todos governar…”</p>

<p>Essa frase resume o principal conflito da história, representando o poder absoluto do Anel e o perigo que ele traz para toda a Terra Média.</p>

<p class="frase">“Mesmo a menor das pessoas pode mudar o curso do futuro.”</p>

<p>Uma das mensagens mais fortes da obra, destacando que coragem e determinação não dependem de tamanho ou força, mas de escolhas.</p>`  },
  {
    id: 3,
    title: "Harry Potter e a Pedra Filosofal",
    author: "J.K. Rowling",
    desc: "Um jovem descobre que é um bruxo e inicia sua jornada em Hogwarts.",
    img: "assets/HarryPotter.jpg",
    rating: 4.8,
    genre: "Fantasia",
    year: 1997,
    pages: 223,
    review: `<p>Harry Potter e a Pedra Filosofal é o ponto de partida de uma das sagas mais conhecidas da literatura contemporânea. A obra apresenta Harry, um garoto que vive uma vida comum até descobrir que pertence ao mundo da magia e que seu destino é muito maior do que imaginava.</p>

  <p>Ao entrar em Hogwarts, o leitor acompanha junto com Harry a descoberta de um universo novo, cheio de regras próprias, criaturas fantásticas, mistérios e amizades marcantes. Essa sensação de descoberta constante é uma das maiores forças do livro.</p>

  <p>Mesmo sendo uma narrativa leve e acessível, a história já trabalha temas importantes como amizade, coragem, pertencimento e o primeiro contato com o mal. O livro consegue equilibrar encanto, aventura e suspense de forma muito envolvente.</p>

  <p>Além disso, a obra também se destaca por:</p>

  <ul>
    <li>Introduzir um universo mágico rico e memorável</li>
    <li>Construir personagens carismáticos e fáceis de acompanhar</li>
    <li>Equilibrar humor, aventura e mistério</li>
    <li>Mostrar o início do amadurecimento de Harry</li>
  </ul>

  <p>O grande mérito da obra está em apresentar um mundo fascinante e, ao mesmo tempo, fazer o leitor sentir que está descobrindo tudo ao lado do protagonista.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“Você é um bruxo, Harry.”</p>

  <p>Esse é um dos momentos mais marcantes do livro, pois representa a ruptura entre a vida comum e o início de uma jornada extraordinária.</p>

  <p class="frase">“Não são nossas habilidades que mostram quem somos...”</p>

  <p>A obra reforça a ideia de que as escolhas têm mais peso do que qualquer dom natural.</p>`
  },
  {
    id: 4,
    title: "O Pequeno Príncipe",
    author: "Antoine de Saint-Exupéry",
    desc: "Uma fábula poética sobre amizade, amor e o essencial invisível aos olhos.",
    img: "assets/oPequenoPrincipe.webp",
    rating: 4.7,
    genre: "Fábula",
    year: 1943,
    pages: 96,
    review: `<p>O Pequeno Príncipe é uma obra breve, mas cheia de significado. Através da jornada de um menino que viaja por diferentes planetas, o livro apresenta reflexões delicadas sobre amor, amizade, solidão e a maneira como os adultos enxergam a vida.</p>

  <p>A narrativa parece simples à primeira vista, mas cada encontro vivido pelo pequeno príncipe carrega uma crítica sutil ao comportamento humano. O livro mostra como a pressa, a vaidade, o poder e a lógica excessiva podem afastar as pessoas daquilo que realmente importa.</p>

  <p>Ao mesmo tempo, a obra valoriza o afeto, o cuidado e a responsabilidade que surgem quando criamos laços com alguém. É uma leitura sensível, simbólica e capaz de tocar leitores de diferentes idades.</p>

  <p>Além disso, o livro também aborda:</p>

  <ul>
    <li>O contraste entre o olhar infantil e o olhar adulto</li>
    <li>O valor emocional das relações</li>
    <li>A solidão e o desejo de conexão</li>
    <li>A importância de enxergar além das aparências</li>
  </ul>

  <p>O grande encanto da obra está em dizer coisas profundas com leveza, como se cada página guardasse uma pequena lição sobre a vida.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“O essencial é invisível aos olhos.”</p>

  <p>Essa é a mensagem mais conhecida do livro e resume sua visão sobre o valor verdadeiro das pessoas e das relações.</p>

  <p class="frase">“Tu te tornas eternamente responsável por aquilo que cativas.”</p>

  <p>A frase reforça a ideia de que criar vínculos envolve cuidado, presença e responsabilidade afetiva.</p>`
  },
  {
    id: 5,
    title: "A Revolução dos Bichos",
    author: "George Orwell",
    desc: "Uma sátira política sobre poder e corrupção em uma fazenda.",
    img: "assets/aRevolucaoDosBichos.jpg",
    rating: 4.6,
    genre: "Sátira",
    year: 1945,
    pages: 112,
    review: `<p>A Revolução dos Bichos é uma obra curta, direta e profundamente crítica. A história mostra animais que se revoltam contra os humanos e assumem o controle da fazenda, acreditando que finalmente viverão em igualdade e liberdade.</p>

  <p>Com o tempo, porém, o poder passa a se concentrar nas mãos de poucos, e aquilo que parecia uma transformação justa vai sendo distorcido aos poucos. Orwell mostra como discursos idealistas podem ser manipulados e como estruturas autoritárias se formam mesmo quando começam com promessas de libertação.</p>

  <p>A obra é simples na forma, mas muito forte no conteúdo. Ela fala sobre poder, corrupção, manipulação da linguagem e sobre a facilidade com que a memória coletiva pode ser alterada para manter privilégios.</p>

  <p>Além disso, o livro também se destaca por:</p>

  <ul>
    <li>Usar uma narrativa acessível para discutir política</li>
    <li>Mostrar como o poder corrompe gradualmente</li>
    <li>Criticar a manipulação ideológica e discursiva</li>
    <li>Permanecer atual mesmo décadas depois</li>
  </ul>

  <p>O grande impacto da obra está em mostrar que a injustiça nem sempre volta de forma explícita — muitas vezes ela retorna disfarçada de ordem e progresso.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“Todos os animais são iguais, mas alguns são mais iguais que os outros.”</p>

  <p>Essa frase resume a crítica central do livro: a igualdade prometida pode ser deformada pelo abuso de poder.</p>

  <p class="frase">“Quatro pernas bom, duas pernas ruim.”</p>

  <p>A obra mostra como slogans simples podem ser usados para controlar pensamentos e reduzir o senso crítico.</p>`
  },
  {
    id: 6,
    title: "O Código Da Vinci",
    author: "Dan Brown",
    desc: "Um thriller que envolve mistérios religiosos e sociedades secretas.",
    img: "assets/oCodigoDaVince.jpg",
    rating: 4.5,
    genre: "Thriller",
    year: 2003,
    pages: 489,
    review: `<p>O Código Da Vinci é um thriller marcado pelo ritmo acelerado e pela sucessão constante de enigmas. A história acompanha Robert Langdon em uma investigação que mistura assassinato, símbolos, arte, religião e sociedades secretas.</p>

  <p>A narrativa é construída para prender a atenção do leitor com capítulos curtos, revelações frequentes e mudanças de direção que mantêm o suspense. Cada pista parece abrir novas perguntas, fazendo com que a leitura avance com grande fluidez.</p>

  <p>Mais do que resolver um mistério, o livro explora a ideia de que símbolos, obras de arte e narrativas históricas podem esconder significados muito maiores do que aparentam. Essa combinação entre suspense e conhecimento é um dos seus principais atrativos.</p>

  <p>Além disso, a obra também se destaca por:</p>

  <ul>
    <li>Ter uma leitura rápida e muito envolvente</li>
    <li>Misturar arte, religião e investigação</li>
    <li>Usar reviravoltas frequentes para manter a tensão</li>
    <li>Construir um clima constante de perseguição e descoberta</li>
  </ul>

  <p>O grande diferencial do livro está em transformar referências históricas e artísticas em peças de um suspense eletrizante.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“Nada é exatamente o que parece.”</p>

  <p>A obra trabalha o tempo inteiro com a ideia de que toda pista pode ter mais de um significado.</p>

  <p class="frase">“Cada símbolo guarda uma camada de interpretação.”</p>

  <p>Esse espírito resume bem a leitura, em que cada descoberta abre espaço para novas suspeitas.</p>`
  },
  {
    id: 7,
    title: "Orgulho e Preconceito",
    author: "Jane Austen",
    desc: "Uma história clássica de amor e julgamentos sociais na Inglaterra.",
    img: "assets/orgulho_e_preconceito.webp",
    rating: 4.6,
    genre: "Romance",
    year: 1813,
    pages: 432,
    review: ` <p>Orgulho e Preconceito é um romance que vai muito além da história de amor entre Elizabeth Bennet e Mr. Darcy. Jane Austen constrói uma narrativa elegante sobre julgamentos precipitados, orgulho, convenções sociais e amadurecimento pessoal.</p>

  <p>A relação entre os protagonistas se desenvolve a partir de mal-entendidos, diferenças de comportamento e primeiras impressões equivocadas. Aos poucos, a obra mostra como tanto o orgulho quanto o preconceito podem distorcer a forma como enxergamos os outros.</p>

  <p>Ao mesmo tempo, o livro também critica as expectativas impostas às mulheres, a importância do casamento na estrutura social da época e a influência da posição econômica nas relações humanas.</p>

  <p>Além disso, a obra também se destaca por:</p>

  <ul>
    <li>Ter diálogos inteligentes e refinados</li>
    <li>Construir uma protagonista forte e observadora</li>
    <li>Criticar as convenções sociais de sua época</li>
    <li>Trabalhar romance com profundidade emocional</li>
  </ul>

  <p>O grande mérito do livro está em unir sensibilidade, ironia e crítica social em uma história que continua atual.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“As primeiras impressões nem sempre revelam a verdade.”</p>

  <p>Esse é um dos eixos centrais da obra, que mostra como percepções rápidas podem ser injustas ou incompletas.</p>

  <p class="frase">“Orgulho e preconceito afastam aquilo que o entendimento aproxima.”</p>

  <p>A narrativa reforça que amadurecer também significa rever a forma como julgamos os outros.</p>`
  },
  {
    id: 8,
    title: "O Hobbit",
    author: "J.R.R. Tolkien",
    desc: "A aventura de Bilbo Bolseiro em busca de um tesouro guardado por um dragão.",
    img: "assets/oHobbit.jpg",
    rating: 4.7,
    genre: "Fantasia",
    year: 1937,
    pages: 310,
    review: ` <p>O Hobbit acompanha Bilbo Bolseiro, um personagem inicialmente acomodado e bastante distante de qualquer espírito aventureiro. Sua vida muda quando ele é levado a participar de uma jornada ao lado de anões e do mago Gandalf em busca de um tesouro guardado por um dragão.</p>

  <p>Ao longo do caminho, Bilbo enfrenta perigos, criaturas fantásticas e situações que o obrigam a crescer. O livro trabalha muito bem a transformação do personagem, mostrando como coragem e inteligência podem surgir mesmo em alguém que parecia improvável para grandes feitos.</p>

  <p>A narrativa é leve, envolvente e cheia de imaginação, funcionando tanto como aventura independente quanto como porta de entrada para o universo maior da Terra Média.</p>

  <p>Além disso, a obra também se destaca por:</p>

  <ul>
    <li>Mostrar uma jornada de amadurecimento pessoal</li>
    <li>Equilibrar humor, fantasia e aventura</li>
    <li>Apresentar criaturas e cenários memoráveis</li>
    <li>Servir de introdução ao universo criado por Tolkien</li>
  </ul>

  <p>O grande encanto do livro está em mostrar que até alguém aparentemente comum pode descobrir uma força extraordinária dentro de si.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“Bilbo não saiu de casa sendo herói — ele foi se tornando um.”</p>

  <p>A obra valoriza o crescimento gradual do personagem, que amadurece a partir das escolhas que faz.</p>

  <p class="frase">“A aventura começa onde termina o conforto.”</p>

  <p>A jornada de Bilbo mostra que o desconhecido pode ser assustador, mas também transformador.</p>`
  },
  {
    id: 9,
    title: "Moby Dick",
    author: "Herman Melville",
    desc: "A obsessiva caça à baleia branca liderada pelo Capitão Ahab.",
    img: "assets/mobyDick.jpg",
    rating: 4.3,
    genre: "Romance",
    year: 1851,
    pages: 635,
    review: `<p>Moby Dick é uma obra intensa e simbólica sobre obsessão, confronto com o desconhecido e destruição. A história acompanha a jornada do capitão Ahab, consumido pela necessidade de perseguir a baleia branca que se tornou o centro absoluto de sua existência.</p>

  <p>Mais do que uma aventura marítima, o livro discute a força da obsessão humana, a relação entre homem e natureza e os limites da razão quando um objetivo passa a dominar completamente a mente.</p>

  <p>A baleia branca assume um valor simbólico poderoso: ela é ao mesmo tempo inimiga, mistério, desafio e projeção de tudo aquilo que Ahab não consegue controlar. Isso torna a narrativa densa e cheia de interpretações.</p>

  <p>Além disso, a obra também se destaca por:</p>

  <ul>
    <li>Explorar a obsessão como força destrutiva</li>
    <li>Usar o mar como espaço de mistério e confronto</li>
    <li>Construir forte simbolismo em torno da baleia</li>
    <li>Ir muito além de uma simples narrativa de caça</li>
  </ul>

  <p>O grande impacto do livro está em mostrar como a busca cega por um único objetivo pode consumir completamente uma vida.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“A obsessão de Ahab cresce acima de qualquer limite.”</p>

  <p>A narrativa mostra como sua busca deixa de ser racional e se torna uma força quase autodestrutiva.</p>

  <p class="frase">“A baleia branca é mais do que um animal: é um símbolo.”</p>

  <p>Ela representa tudo aquilo que desafia o controle humano e desperta fascínio e medo ao mesmo tempo.</p>`
  },
  {
    id: 10,
    title: "Crime e Castigo",
    author: "Fiódor Dostoiévski",
    desc: "Um mergulho psicológico na mente de um jovem criminoso.",
    img: "assets/crimeECastigo.jpg",
    rating: 4.8,
    genre: "Psicológico",
    year: 1866,
    pages: 671,
    review: `<p>Crime e Castigo é um dos romances psicológicos mais intensos da literatura. A obra acompanha Raskólnikov, um jovem que comete um assassinato acreditando possuir razões intelectuais para isso, mas que logo passa a enfrentar o peso insuportável das consequências internas de seu ato.</p>

  <p>A grande força do livro está na maneira como Dostoiévski mergulha na mente do personagem. Culpa, orgulho, delírio, angústia e conflito moral são explorados de forma profunda, fazendo com que o leitor acompanhe uma batalha interior tão importante quanto qualquer acontecimento externo.</p>

  <p>O livro discute justiça, sofrimento, arrogância intelectual e a ilusão de que alguém pode se colocar acima da moral comum sem pagar um preço por isso.</p>

  <p>Além disso, a obra também se destaca por:</p>

  <ul>
    <li>Explorar culpa e sofrimento de forma extremamente profunda</li>
    <li>Trabalhar dilemas éticos e filosóficos complexos</li>
    <li>Construir um protagonista perturbado e memorável</li>
    <li>Transformar o psicológico em centro da narrativa</li>
  </ul>

  <p>O grande impacto da obra está em mostrar que o verdadeiro castigo nem sempre vem de fora — muitas vezes ele nasce dentro da própria consciência.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“A culpa pesa antes mesmo de qualquer julgamento.”</p>

  <p>O romance deixa claro que a consciência pode ser mais cruel do que qualquer punição externa.</p>

  <p class="frase">“A mente tenta justificar o crime, mas o coração não acompanha.”</p>

  <p>Essa tensão entre razão e consciência move grande parte do sofrimento do protagonista.</p>`
  },
  {
    id: 11,
    title: "A Metamorfose",
    author: "Franz Kafka",
    desc: "Um homem acorda transformado em um inseto gigante.",
    img: "assets/aMetamorfose.jpg",
    rating: 4.4,
    genre: "Ficção",
    year: 1915,
    pages: 128,
    review: `<p>A Metamorfose começa de forma absurda: Gregor Samsa acorda transformado em um inseto monstruoso. No entanto, o centro da obra não está apenas nessa transformação fantástica, mas na forma como sua família e o mundo ao redor passam a enxergá-lo a partir disso.</p>

  <p>Kafka constrói uma narrativa desconfortável sobre rejeição, inutilidade, solidão e desumanização. O que mais impacta não é apenas a mudança física de Gregor, mas o fato de que seu valor parece desaparecer à medida que ele deixa de ser útil.</p>

  <p>A obra é curta, mas extremamente simbólica, levantando questões sobre identidade, afeto, responsabilidade familiar e a fragilidade da dignidade humana.</p>

  <p>Além disso, o livro também aborda:</p>

  <ul>
    <li>O isolamento progressivo do protagonista</li>
    <li>A perda de identidade e pertencimento</li>
    <li>A relação entre utilidade e valor humano</li>
    <li>O desconforto como marca central da narrativa</li>
  </ul>

  <p>O grande poder da obra está em transformar o absurdo em uma forma intensa de falar sobre dores muito reais da experiência humana.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“O choque maior não está na transformação, mas na reação dos outros.”</p>

  <p>A narrativa mostra que o abandono emocional pode ser tão brutal quanto qualquer mudança física.</p>

  <p class="frase">“Gregor deixa de ser visto como pessoa antes mesmo de deixar de ser lembrado.”</p>

  <p>A obra questiona de forma dura o valor que a sociedade atribui à utilidade e à aparência.</p>`
  },
  {
    id: 12,
    title: "O Alquimista",
    author: "Paulo Coelho",
    desc: "Uma jornada espiritual em busca de um sonho pessoal.",
    img: "assets/oAlquimista.jpg",
    rating: 4.6,
    genre: "Filosófico",
    year: 1988,
    pages: 208,
    review: `<p>O Alquimista conta a jornada de Santiago, um jovem pastor que decide seguir um sonho recorrente em busca de um tesouro. Ao longo do caminho, porém, ele descobre que a viagem lhe oferece muito mais do que um objetivo material: oferece aprendizado, autoconhecimento e transformação.</p>

  <p>A narrativa é simples, simbólica e cheia de mensagens sobre coragem, propósito e escuta interior. O livro trabalha a ideia de que seguir um sonho exige atenção aos sinais da vida, confiança e disposição para enfrentar o desconhecido.</p>

  <p>Com linguagem acessível e tom reflexivo, a obra se conecta facilmente com leitores que gostam de histórias que unem jornada exterior e crescimento interior.</p>

  <p>Além disso, o livro também aborda:</p>

  <ul>
    <li>A busca pelo propósito pessoal</li>
    <li>O valor do autoconhecimento</li>
    <li>A coragem necessária para seguir sonhos</li>
    <li>A importância de aprender com o caminho</li>
  </ul>

  <p>O grande mérito da obra está em transformar uma jornada simples em uma reflexão ampla sobre destino, escolhas e sentido da vida.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“Quando se deseja algo com verdade, o mundo parece se mover junto.”</p>

  <p>A obra transmite a ideia de que propósito e ação caminham lado a lado.</p>

  <p class="frase">“O tesouro também está naquilo que a jornada ensina.”</p>

  <p>Mais do que o destino final, o livro valoriza a transformação que acontece durante o caminho.</p>`
  },
  {
    id: 13,
    title: "Percy Jackson e o Ladrão de Raios",
    author: "Rick Riordan",
    desc: "Um jovem descobre ser filho de um deus grego.",
    img: "assets/percyJackson.jpg",
    rating: 4.7,
    genre: "Fantasia",
    year: 2005,
    pages: 377,
    review: `<p>Percy Jackson e o Ladrão de Raios mistura aventura, humor e mitologia grega de maneira muito dinâmica. A história acompanha Percy, um garoto que descobre ser filho de Poseidon e passa a fazer parte de um universo em que deuses, monstros e profecias são reais.</p>

  <p>A leitura é rápida e divertida, com cenas de ação constantes e uma linguagem que aproxima bastante o leitor. Um dos grandes méritos da obra é atualizar a mitologia clássica e apresentá-la de forma acessível para o público jovem.</p>

  <p>Ao mesmo tempo, o livro também fala sobre identidade, amizade, coragem e pertencimento, mostrando o crescimento de Percy diante de responsabilidades que ele jamais imaginou ter.</p>

  <p>Além disso, a obra também se destaca por:</p>

  <ul>
    <li>Reinterpretar a mitologia grega de forma moderna</li>
    <li>Ter ritmo ágil e envolvente</li>
    <li>Construir personagens carismáticos</li>
    <li>Equilibrar humor, ação e fantasia</li>
  </ul>

  <p>O grande charme do livro está em transformar histórias antigas em uma aventura atual, divertida e cheia de personalidade.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“Descobrir quem você é pode mudar tudo.”</p>

  <p>A trajetória de Percy é marcada justamente por esse despertar para a própria origem e para o próprio valor.</p>

  <p class="frase">“Ser diferente deixa de ser fraqueza quando se entende o próprio lugar.”</p>

  <p>O livro trabalha muito bem a ideia de identidade como força, e não como limitação.</p>`
  },
  {
    id: 14,
    title: "Jogos Vorazes",
    author: "Suzanne Collins",
    desc: "Uma competição mortal em um futuro distópico.",
    img: "assets/jogosVorazes.jpg",
    rating: 4.7,
    genre: "Distopia",
    year: 2008,
    pages: 374,
    review: ` <p>Jogos Vorazes apresenta uma sociedade desigual e violenta em que jovens são obrigados a participar de uma competição mortal transformada em espetáculo. A história acompanha Katniss Everdeen, que entra nesse sistema cruel e acaba se tornando símbolo de resistência.</p>

  <p>A narrativa combina ação intensa, suspense e forte crítica social. O livro questiona a naturalização da violência, o uso do entretenimento como ferramenta de controle e a forma como o poder manipula vidas e narrativas.</p>

  <p>Além da tensão constante, a obra também se destaca pela construção de Katniss, uma protagonista forte, humana e marcada por escolhas difíceis em um ambiente em que sobreviver nem sempre significa vencer de verdade.</p>

  <p>Além disso, o livro também aborda:</p>

  <ul>
    <li>Controle político e manipulação da imagem</li>
    <li>Desigualdade social extrema</li>
    <li>Sobrevivência em um ambiente hostil</li>
    <li>Resistência e impacto simbólico das ações</li>
  </ul>

  <p>O grande impacto da obra está em unir entretenimento, tensão e crítica política em uma narrativa muito envolvente.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“A sobrevivência pode se transformar em ato de resistência.”</p>

  <p>A jornada de Katniss mostra que, em certos contextos, até permanecer viva já desafia o sistema.</p>

  <p class="frase">“O espetáculo também pode ser uma forma de opressão.”</p>

  <p>O livro critica a forma como a violência é usada para controle e entretenimento ao mesmo tempo.</p>`
  },
  {
    id: 15,
    title: "A Menina que Roubava Livros",
    author: "Markus Zusak",
    desc: "Uma história emocionante narrada pela Morte durante a Segunda Guerra.",
    img: "assets/aMeninaQueRoubavaLivros.jpg",
    rating: 4.8,
    genre: "Drama",
    year: 2005,
    pages: 552,
    review: `<p>A Menina que Roubava Livros é uma obra profundamente emocionante ambientada na Alemanha nazista e narrada pela própria Morte. A história acompanha Liesel, uma garota que encontra nas palavras e nos livros um refúgio em meio à guerra, à perda e ao medo.</p>

  <p>A escolha da narradora torna a leitura única, pois mistura sensibilidade, melancolia e observação humana. O livro mostra como, mesmo em tempos de brutalidade, ainda existe espaço para afeto, amizade e pequenos gestos de resistência.</p>

  <p>Os livros, nesse contexto, deixam de ser apenas objetos e passam a representar abrigo, liberdade e humanidade. A narrativa é poética, dolorosa e cheia de passagens que permanecem com o leitor.</p>

  <p>Além disso, a obra também se destaca por:</p>

  <ul>
    <li>Ter uma narração única e marcante</li>
    <li>Mostrar o poder transformador das palavras</li>
    <li>Retratar a humanidade em meio à guerra</li>
    <li>Combinar dor, beleza e afeto de forma sensível</li>
  </ul>

  <p>O grande impacto do livro está em mostrar que, mesmo cercadas de destruição, as palavras ainda podem guardar consolo, memória e resistência.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“As palavras podem ferir, mas também podem salvar.”</p>

  <p>Essa ideia atravessa toda a obra, mostrando o poder que a linguagem tem sobre a vida das pessoas.</p>

  <p class="frase">“Mesmo a Morte reconhece a força da humanidade.”</p>

  <p>A narração evidencia o contraste entre a crueldade da guerra e a sensibilidade dos vínculos humanos.</p>`
  },
  {
    id: 16,
    title: "Drácula",
    author: "Bram Stoker",
    desc: "O clássico conto do vampiro mais famoso da literatura.",
    img: "assets/dracula.webp",
    rating: 4.5,
    genre: "Terror",
    year: 1897,
    pages: 418,
    review: `<p>Drácula é um dos grandes clássicos do terror gótico e uma das obras mais influentes da literatura fantástica. A narrativa apresenta o conde Drácula como uma figura ameaçadora, misteriosa e ligada a tudo aquilo que escapa à lógica comum.</p>

  <p>Construído por meio de cartas, relatos e diários, o livro cria um clima de tensão gradual, em que o medo cresce aos poucos. Essa estrutura contribui para a sensação de incerteza e para o suspense que marca a leitura.</p>

  <p>A obra também trabalha o confronto entre racionalidade e sobrenatural, além de explorar desejo, superstição, perigo e o fascínio pelo desconhecido.</p>

  <p>Além disso, o livro também se destaca por:</p>

  <ul>
    <li>Construir suspense de forma lenta e atmosférica</li>
    <li>Ser referência central do terror gótico</li>
    <li>Transformar Drácula em figura icônica da literatura</li>
    <li>Trabalhar medo e fascínio em equilíbrio constante</li>
  </ul>

  <p>O grande mérito da obra está em criar uma sensação de ameaça que se espalha devagar, mas nunca deixa de crescer.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“O medo em Drácula nasce tanto do mistério quanto da presença.”</p>

  <p>A figura do conde é inquietante porque mistura silêncio, sedução e perigo.</p>

  <p class="frase">“O desconhecido pode ser tão atraente quanto assustador.”</p>

  <p>Esse contraste é uma das forças centrais do livro e do imaginário em torno do vampiro.</p>`
  },
  {
    id: 17,
    title: "Frankenstein",
    author: "Mary Shelley",
    desc: "Um cientista cria uma criatura que foge ao seu controle.",
    img: "assets/frankenstain.webp",
    rating: 4.6,
    genre: "Terror",
    year: 1818,
    pages: 280,
    review: `<p>Frankenstein é muito mais do que uma história de terror sobre um cientista e sua criação. A obra acompanha Victor Frankenstein, que desafia os limites da vida ao criar uma criatura, mas não assume a responsabilidade pelo que fez.</p>

  <p>O livro discute ambição, solidão, rejeição e ética científica de forma surpreendentemente atual. A criatura, longe de ser apenas monstruosa, é trágica, sensível e marcada pelo abandono, o que torna a narrativa muito mais complexa do que parece à primeira vista.</p>

  <p>Mary Shelley constrói uma história sobre consequências, mostrando como o desejo de ultrapassar limites sem responsabilidade pode gerar sofrimento profundo tanto para quem cria quanto para aquilo que é criado.</p>

  <p>Além disso, a obra também se destaca por:</p>

  <ul>
    <li>Questionar os limites morais da ciência</li>
    <li>Retratar o abandono e a rejeição como forças destrutivas</li>
    <li>Construir uma criatura complexa e dolorosamente humana</li>
    <li>Unir terror, filosofia e tragédia</li>
  </ul>

  <p>O grande impacto da obra está em mostrar que criar algo sem assumir responsabilidade pode ser tão monstruoso quanto qualquer aparência assustadora.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“A criação não nasce monstruosa; ela se torna assim também pela rejeição.”</p>

  <p>O livro mostra que abandono e exclusão podem moldar profundamente aquilo que alguém se torna.</p>

  <p class="frase">“O verdadeiro horror está nas consequências da irresponsabilidade.”</p>

  <p>A narrativa questiona o preço de ultrapassar limites éticos sem refletir sobre seus efeitos.</p>`
  },
  {
    id: 18,
    title: "It: A Coisa",
    author: "Stephen King",
    desc: "Um grupo de amigos enfrenta uma entidade maligna.",
    img: "assets/itACoisa.jpg",
    rating: 4.5,
    genre: "Terror",
    year: 1986,
    pages: 1138,
    review: `<p>It: A Coisa é uma obra extensa e intensa que mistura terror sobrenatural, trauma, amizade e memória. A história acompanha um grupo de amigos que enfrenta uma entidade maligna capaz de assumir diferentes formas, geralmente ligadas aos medos mais profundos de cada um.</p>

  <p>Stephen King constrói um horror que não depende apenas de sustos, mas de tensão psicológica e emocional. O medo em It nasce tanto da criatura quanto das marcas que a infância, a violência e o trauma deixam nos personagens.</p>

  <p>A amizade entre os protagonistas é um dos pilares centrais da narrativa. É justamente essa conexão que dá força à história, equilibrando o horror com humanidade, afeto e lealdade.</p>

  <p>Além disso, a obra também se destaca por:</p>

  <ul>
    <li>Trabalhar o medo como experiência psicológica</li>
    <li>Explorar traumas da infância e suas permanências</li>
    <li>Construir uma entidade que assume múltiplas formas</li>
    <li>Valorizar a amizade como resistência ao horror</li>
  </ul>

  <p>O grande impacto do livro está em mostrar que o terror mais duradouro nem sempre é o que aparece diante dos olhos, mas aquilo que permanece dentro da mente.</p>

  <p class="titulo-trecho">Trechos marcantes</p>

  <p class="frase">“O medo em It não é apenas visto — ele é sentido.”</p>

  <p>A obra transforma inseguranças, traumas e lembranças em parte essencial do horror.</p>

  <p class="frase">“Enfrentar a criatura também significa enfrentar aquilo que ficou guardado.”</p>

  <p>O livro mostra que o passado e os medos internos têm papel central na luta dos personagens.</p>`
  }
];


currentBook: any = {} //objeto

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.bookId = Number(this.route.snapshot.paramMap.get('id'));  // pega o ID da URL
    console.log('aqui',this.bookId)
    this.currentBook = this.bookList[9];
    console.log(this.currentBook.desc)
    for (let i = 0; i < this.bookList.length; i++){
      if (this.bookList[i].id === this.bookId){
        this.currentBook = this.bookList[i];
      }
    }
    }
  }
