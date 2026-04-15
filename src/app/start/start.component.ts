import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PagTitleComponent } from "../pag-title/pag-title.component";

@Component({
  selector: 'app-start',
  imports: [CommonModule, RouterModule, PagTitleComponent],
  templateUrl: './start.component.html',
  styleUrl: './start.component.scss'
})
export class StartComponent {
bookList = [
  {
    "id": 1,
    "title": "Dom Casmurro",
    "author": "Machado de Assis",
    "desc": "Não foi só a história que me prendeu… foi a dúvida que ficou. \nEnquanto eu lia, parecia tudo muito claro, quase óbvio.\nMas depois comecei a revisitar mentalmente cada detalhe, cada fala, cada silêncio.\nTem algo ali que não se resolve completamente — e talvez nunca se resolva. \nQuanto mais eu penso, mais percebo que ainda tenho muito a questionar sobre tudo isso.",
    "img": "assets/Dom_Casmurro.jpg"
  },
  {
    "id": 2,
    "title": "O Senhor dos Anéis",
    "author": "J.R.R. Tolkien",
    "desc": " Comecei achando que seria só uma grande aventura… mas é muito mais do que isso. \nA profundidade da história vai se revelando aos poucos, quase sem pressa. \nEm certos momentos, parece que você está vivendo aquilo junto com os personagens. \nNão é só sobre a jornada, mas sobre o que ela representa. \nE mesmo depois de terminar, sinto que ainda não consegui absorver tudo que essa história tem.",
    "img": "assets/senhorDosAneis.webp"
  },
  {
    "id": 3,
    "title": "Harry Potter e a Pedra Filosofal",
    "author": "J.K. Rowling",
    "desc": "Foi uma leitura que me envolveu de um jeito muito natural.\nO mundo vai se abrindo aos poucos, e quando você percebe, já está completamente dentro dele.\nTem uma sensação de descoberta constante, como se tudo fosse novo.\nOs personagens te fazem querer continuar, sem esforço.\nE no final, fica claro que isso é só o começo… e que ainda tem muito mais por trás.",
    "img": "assets/HarryPotter.jpg"
  },
  {
    "id": 4,
    "title": "O Pequeno Príncipe",
    "author": "Antoine de Saint-Exupéry",
    "desc": " Parece uma leitura simples à primeira vista… mas não é. \nCada trecho carrega um significado que vai além do que está escrito. \nEm vários momentos, me peguei refletindo sem perceber. \nÉ aquele tipo de livro que fala de forma leve, mas toca em coisas profundas. \nE mesmo depois de terminar, sinto que ainda não compreendi tudo que ele quis dizer.",
    "img": "assets/oPequenoPrincipe.webp"
  },
  {
    "id": 5,
    "title": "A Revolução dos Bichos",
    "author": "George Orwell",
    "desc": " No começo, parece uma história quase inocente. \nMas conforme avança, tudo vai ganhando outro significado. \nAs mudanças acontecem de forma sutil, quase imperceptível. \nE quando você percebe, já está diante de algo muito mais pesado. \nFiquei com a sensação de que entendi… mas ao mesmo tempo, ainda tem muito ali pra ser pensado",
    "img": "assets/aRevolucaoDosBichos.jpg"
  },
  {
    "id": 6,
    "title": "O Código Da Vinci",
    "author": "Dan Brown",
    "desc": " Foi uma leitura que me prendeu do começo ao fim. \nCada capítulo traz uma nova informação, uma nova dúvida. \nQuando eu achava que tinha entendido, algo mudava completamente. \nA sensação é de estar sempre um passo atrás da verdade. \nE mesmo depois de terminar, fiquei pensando se realmente entendi tudo.",
    "img": "assets/oCodigoDaVince.jpg"
  },
  {
    "id": 7,
    "title": "Orgulho e Preconceito",
    "author": "Jane Austen",
    "desc": " Demorei pra entrar na história, mas quando entrei, me envolvi de verdade. \nAs relações vão se construindo aos poucos, de forma muito real. \nEm vários momentos, me vi julgando junto com os personagens. \nE isso me fez perceber o quanto a percepção pode enganar. \nNo fim, fiquei pensando em quantas coisas ainda poderiam ser vistas de outro jeito.",
    "img": "assets/orgulho_e_preconceito.webp"
  },
  {
    "id": 8,
    "title": "O Hobbit",
    "author": "J.R.R. Tolkien",
    "desc": " A história começa leve, quase despretensiosa. \nMas aos poucos vai crescendo e ganhando mais significado. \nA jornada do personagem é algo que evolui de forma muito natural. \nVocê acompanha e, sem perceber, já está envolvido emocionalmente. \nE quando termina, fica a sensação de que essa jornada não acabou completamente.",
    "img": "assets/oHobbit.jpg"
  },
  {
    "id": 9,
    "title": "Moby Dick",
    "author": "Herman Melville",
    "desc": " É uma leitura intensa, quase sufocante em alguns momentos. \nA obsessão do personagem vai crescendo de forma gradual. \nE você começa a sentir o peso disso junto com ele. \nNão é só uma busca… é algo muito mais profundo. \nE mesmo depois de terminar, parece que essa obsessão ainda continua de alguma forma.",
    "img": "assets/mobyDick.jpg"
  },
  {
    "id": 10,
    "title": "Crime e Castigo",
    "author": "Fiódor Dostoiévski",
    "desc": " Esse livro me colocou dentro da mente do personagem. \nE isso não é algo confortável. \nA forma como os pensamentos são construídos é intensa. \nVocê entende, questiona, se incomoda… tudo ao mesmo tempo. \nE no final, parece que a história não termina — ela continua na sua cabeça.",
    "img": "assets/crimeECastigo.jpg"
  },
  {
    "id": 11,
    "title": "A Metamorfose",
    "author": "Franz Kafka",
    "desc": " Desde o início, existe algo estranho no ar. \nMas o mais impactante não é o que acontece… é como tudo reage a isso. \nA leitura causa um desconforto constante. \nVocê tenta entender, mas nunca entende completamente. \nE quando termina, a sensação é de que aquilo ainda está acontecendo de alguma forma.",
    "img": "assets/aMetamorfose.jpg"
  },
  {
    "id": 12,
    "title": "O Alquimista",
    "author": "Paulo Coelho",
    "desc": " É uma leitura que parece simples, mas não é superficial. \nA jornada do personagem vai ganhando significado aos poucos. \nEm vários momentos, me peguei refletindo sobre minha própria vida. \nTem algo ali que conversa diretamente com quem lê. \nE mesmo depois de terminar, sinto que ainda não cheguei a uma conclusão sobre tudo isso.",
    "img": "assets/oAlquimista.jpg"
  },
  {
    "id": 13,
    "title": "Percy Jackson e o Ladrão de Raios",
    "author": "Rick Riordan",
    "desc": " A leitura é leve, rápida e muito envolvente. \nA mistura com mitologia deixa tudo mais interessante. \nOs acontecimentos são dinâmicos, mas deixam marcas. \nVocê se envolve sem perceber. \nE quando termina, dá a sensação de que aquilo ainda vai crescer muito mais.",
    "img": "assets/percyJackson.jpg"
  },
  {
    "id": 14,
    "title": "Jogos Vorazes",
    "author": "Suzanne Collins",
    "desc": " Esse livro me deixou tensa o tempo inteiro. \nA sensação de perigo é constante. \nAs escolhas dos personagens são difíceis e pesadas. \nEm vários momentos, me coloquei no lugar deles. \nE mesmo depois de terminar, parece que aquele jogo ainda não acabou.",
    "img": "assets/jogosVorazes.jpg"
  },
  {
    "id": 15,
    "title": "A Menina que Roubava Livros",
    "author": "Markus Zusak",
    "desc": " Esse livro me tocou de um jeito diferente. \nA narrativa é delicada, mas muito intensa. \nOs momentos simples carregam muito significado. \nEm vários pontos, precisei parar pra absorver. \nE mesmo depois de terminar, a história continua comigo de alguma forma.",
    "img": "assets/aMeninaQueRoubavaLivros.jpg"
  },
  {
    "id": 16,
    "title": "Drácula",
    "author": "Bram Stoker",
    "desc": "O clássico conto do vampiro mais famoso da literatura.\nO clima da história vai sendo construído aos poucos. \nNada acontece de forma apressada. \nO mistério cresce de maneira silenciosa. \nE quando você percebe, já está completamente envolvido. \nE mesmo depois de terminar, parece que a presença da história ainda permanece.",
    "img": "assets/dracula.webp"
  },
  {
    "id": 17,
    "title": "Frankenstein",
    "author": "Mary Shelley",
    "desc": "Um cientista que cria uma criatura que foge ao seu controle. \n Esse livro vai muito além do que eu imaginava. \nNão é só sobre criação, mas sobre consequências. \nAs reflexões são mais profundas do que parecem. \nEm vários momentos, me peguei questionando tudo. \nE até agora, sinto que ainda não tenho uma resposta definitiva.",
    "img": "assets/frankenstain.webp"
  },
  {
    "id": 18,
    "title": "It: A Coisa",
    "author": "Stephen King",
    "desc": " Esse livro mexe com um tipo de medo diferente. \nNão é só o que acontece, mas o que fica depois.\nA tensão vai crescendo aos poucos. \nEm vários momentos, fiquei realmente desconfortável. \nE mesmo depois de terminar, parece que aquela sensação ainda não foi embora.",
    "img": "assets/itACoisa.jpg"
  }
]
}
