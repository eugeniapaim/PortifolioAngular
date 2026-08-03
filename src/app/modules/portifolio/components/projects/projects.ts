import { Component, inject, signal } from '@angular/core';

//Interface
import { IProjects } from '../../interface/IProjects';

//Material
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

//Enum
import { EDialogPanelClass } from '../../enum/EDialogPanelClass.enum';

//Dialog
import { DialogProjects } from '../dialog/dialog-projects/dialog-projects';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [MatDialogModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss'],
})
export class Projects {

  #dialog = inject(MatDialog);

  public arrayProjets = signal<IProjects[]>([
    {
      src: 'assets/img/projects/disneyplus.svg',
      alt: 'imagem do projeto',
      title:'Clone do site Disney+',
      width: '100px',
      height: '51px',
      description: 'Este projeto é um clone da interface do Disney+, desenvolvido com foco em prática de front-end, replicando a experiência visual e interativa da plataforma original.',
      links: [
        {
          name: 'Conheça o projeto',
          href: 'https://github.com/eugeniapaim/clone-disneyplus'
        }
      ]
    },
    {
      src: 'https://festivaldeoxum.com.br/wp-content/uploads/2025/11/festival-de-oxum-logo-branco.png',
      alt: 'imagem do logo do festival',
      title:'Site Festival de Oxum',
      width: '100px',
      height: '51px',
      description: 'Desenvolvimento de website institucional em WordPress para divulgação do Festival de Oxum, evento cultural, espiritual e ambiental realizado em Porto Alegre. O projeto foi criado com foco em navegação intuitiva, apresentação da programação, informações sobre o festival, formulário de contato e responsividade para dispositivos móveis, proporcionando uma experiência acessível e alinhada à identidade visual do evento.',
      links: [
        {
          name: 'Conheça o site',
          href: 'https://festivaldeoxum.com.br'
        }
      ]
    },
    {
      src: 'https://lista-de-tarefa-brown.vercel.app/',
      alt: 'imagem do logo da lista de tarefas',
      title:'Lista de tarefas',
      width: '100px',
      height: '51px',
      description: 'Este projeto é uma aplicação de lista de tarefas desenvolvida com Angular e Angular Material, criada com o objetivo de praticar o desenvolvimento de interfaces modernas e a implementação de funcionalidades comuns em aplicações de gerenciamento de tarefas. A aplicação permite adicionar, editar, concluir e remover tarefas de forma simples e intuitiva, proporcionando uma experiência de uso fluida e responsiva. Para garantir a persistência das informações sem a necessidade de um banco de dados, os dados são armazenados localmente no navegador por meio do Local Storage, permitindo que as tarefas permaneçam disponíveis mesmo após o usuário fechar ou atualizar a página. Durante o desenvolvimento, foram aplicados conceitos de componentização, gerenciamento de estado da interface, manipulação de eventos e boas práticas de desenvolvimento com Angular, além da utilização do Angular Material para oferecer uma interface consistente, acessível e alinhada aos princípios do Material Design.',
      links: [
        {
          name: 'Conheça o site',
          href: 'https://lista-de-tarefa-brown.vercel.app/'
        }
      ]
    },
  ])

  public openDialog(data:IProjects){
    this.#dialog.open(DialogProjects, {
      data,
      panelClass: EDialogPanelClass.PROJECTS
    })
  }
}
