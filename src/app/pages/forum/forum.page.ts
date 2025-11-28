import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Auth } from '@angular/fire/auth';
import { ForumService } from '../../services/forum.service';
import { Unsubscribe } from 'firebase/firestore';

@Component({
  selector: 'app-forum',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatSnackBarModule
  ],
  providers: [ForumService],
  templateUrl: './forum.page.html',
  styleUrls: ['./forum.page.scss']
})
export class ForumPage implements OnInit, OnDestroy {
  posts: any[] = [];
  newTitle = '';
  newContent = '';
  newComment = '';
  spoilers = false;
  reactions = ['👍', '❤️', '😂', '😮', '😢'];
  user: any = null;
  private unsub!: Unsubscribe;

  constructor(
    private forum: ForumService,
    private snack: MatSnackBar,
    private auth: Auth
  ) {}

  ngOnInit() {
    this.user = this.auth.currentUser;
    this.unsub = this.forum.listenPosts(posts => (this.posts = posts));

    // 🔥 Publicaciones simuladas mientras se crean usuarios
    this.simulatePosts();
  }

  ngOnDestroy() {
    this.unsub?.();
  }

  // 🔥 Simulación de publicaciones reales
  simulatePosts() {
    this.posts = [
      {
        id: 'sim1',
        title: '¿Quién else ama los finales abiertos?',
        content: 'Acabo de terminar "El fin del tiempo" y no puedo decidir si amé o odié el final. ¿Les gusta cuando los libros dejan todo en el aire?',
        userId: 'sim',
        userName: 'Luna Lectora',
        userPhoto: '',
        createdAt: { toDate: () => new Date(Date.now() - 1000 * 60 * 30) },
        spoilers: false,
        reactions: { '👍': ['user1', 'user2'], '❤️': ['user3'] },
        comments: [
          {
            id: 'c1',
            userId: 'sim2',
            userName: 'Carlos',
            content: '¡Totalmente! Me encanta cuando puedo imaginar mi propio final.',
            createdAt: { toDate: () => new Date(Date.now() - 1000 * 60 * 15) }
          }
        ]
      },
      {
        id: 'sim2',
        title: 'Spoiler: ¿Quién murió en el capítulo 7?',
        content: 'No puedo creer que hayan matado a *** en el capítulo 7. ¿Alguien más llora cada vez que lo lee?',
        userId: 'sim3',
        userName: 'Ana Booklover',
        userPhoto: '',
        createdAt: { toDate: () => new Date(Date.now() - 1000 * 60 * 60 * 2) },
        spoilers: true,
        reactions: { '😮': ['user4', 'user5'], '😢': ['user6'] },
        comments: []
      },
      {
        id: 'sim3',
        title: 'Recomendación: Libros con magia basada en emociones',
        content: 'Acabo de leer "Magia de Sentimientos" y fue INCREÍBLE. ¿Conocen más libros donde la magia dependa de las emociones?',
        userId: 'sim4',
        userName: 'Emi Reads',
        userPhoto: '',
        createdAt: { toDate: () => new Date(Date.now() - 1000 * 60 * 60 * 5) },
        spoilers: false,
        reactions: { '👍': ['user7'], '😂': ['user8'] },
        comments: []
      }
    ];
  }

  async createPost() {
    if (!this.newTitle.trim() || !this.newContent.trim()) return;

    const user = this.auth.currentUser;
    if (!user) {
      this.snack.open('Debes estar logueado', 'Cerrar', { duration: 3000 });
      return;
    }

    const postData = {
      title: this.newTitle,
      content: this.newContent,
      spoilers: this.spoilers,
      userId: user.uid,
      userName: user.displayName || user.email || 'Anónimo',
      userPhoto: user.photoURL || '',
      reactions: {} as Record<string, string[]>
    };

    await this.forum.createPost(postData);
    this.newTitle = this.newContent = '';
    this.spoilers = false;
    this.snack.open('Publicación creada', 'Cerrar', { duration: 2000 });
  }

  async addComment(postId: string, content: string) {
    if (!content.trim()) return;
    await this.forum.addComment(postId, content);
    this.newComment = '';
  }

  async toggleReaction(postId: string, emoji: string) {
    await this.forum.toggleReaction(postId, emoji);
  }

  async deletePost(postId: string) {
    await this.forum.deletePost(postId);
    this.snack.open('Publicación eliminada', 'Cerrar', { duration: 2000 });
  }

  isOwner(post: any): boolean {
    return post.userId === this.user?.uid;
  }

  userReacted(post: any, emoji: string): boolean {
    return post.reactions?.[emoji]?.includes(this.user?.uid);
  }

  // 🔥 Utilidades
  getTimeAgo(date: any): string {
    const d = date?.toDate ? date.toDate() : new Date(date);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'ahora';
    if (minutes < 60) return `hace ${minutes} min`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `hace ${hours} h`;
    const days = Math.floor(hours / 24);
    return `hace ${days} d`;
  }
}