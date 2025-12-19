import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from "@angular/router";
import gsap from "gsap";

@Component({
  selector: 'app-redirect-page',
  imports: [RouterLink],
  standalone: true,
  templateUrl: './redirect-page.html',
  styleUrl: './redirect-page.css',
})
export class RedirectPage implements AfterViewInit {

  @ViewChild('bgMusic') bgMusicRef!: ElementRef<HTMLAudioElement>;
  @ViewChild('speakerCursor') speakerCursorRef!: ElementRef<HTMLElement>;

  private isMusicPlaying = true;
  private bgMusic!: HTMLAudioElement;
  private speakerCursor!: HTMLElement;

  ngAfterViewInit(): void {
    this.initializeElements();
    this.setupVideoAutoplay();
    this.setupCursorTracking();
    this.setupAnimations(); // Changed from setupGSAPAnimations
  }

  private initializeElements(): void {
    this.bgMusic = this.bgMusicRef?.nativeElement;
    this.speakerCursor = this.speakerCursorRef?.nativeElement;

    if (this.bgMusic) {
      this.bgMusic.volume = 0.5;
    }
  }

  private setupVideoAutoplay(): void {
    const video = document.querySelector('.video-bg') as HTMLVideoElement | null;
    if (!video) return;

    video.muted = true;

    video.play().catch(() => {
      setTimeout(() => video.play(), 500);
    });
  }

  private setupAnimations(): void {
    // Animate elements on page load instead of on scroll
    gsap.fromTo(".left-logo-container", 
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.5 }
    );
    
    gsap.fromTo(".left-cta-button", 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.7 }
    );
    
    gsap.fromTo(".right-logo-container", 
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.5 }
    );
    
    gsap.fromTo(".right-cta-button", 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.7 }
    );
    
    // Animate the center text
    gsap.fromTo(".hero-title", 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out", delay: 0.3 }
    );
  }

  private setupCursorTracking(): void {
    if (!this.speakerCursor) return;

    document.body.style.cursor = 'none';

    this.mouseMoveHandler = (e: MouseEvent) => this.updateCursorPosition(e);
    this.clickHandler = (e: MouseEvent) => this.toggleMusic(e);

    document.addEventListener('mousemove', this.mouseMoveHandler);
    document.addEventListener('click', this.clickHandler);
  }

  private updateCursorPosition(e: MouseEvent): void {
    if (!this.speakerCursor) return;

    this.speakerCursor.style.left = `${e.clientX}px`;
    this.speakerCursor.style.top = `${e.clientY}px`;
  }

  private toggleMusic(event: MouseEvent): void {
    if (!this.bgMusic || !this.speakerCursor) return;

    const target = event.target as HTMLElement;

    if (target.closest('a') || target.closest('button')) return;

    if (this.isMusicPlaying) {
      this.bgMusic.pause();
      this.speakerCursor.classList.add('muted');
    } else {
      this.bgMusic.play().catch(() => {});
      this.speakerCursor.classList.remove('muted');
    }

    this.isMusicPlaying = !this.isMusicPlaying;
  }

  public setMusicState(playing: boolean): void {
    if (!this.bgMusic) return;

    this.isMusicPlaying = playing;

    if (playing) {
      this.bgMusic.play().catch(() => {});
      this.speakerCursor?.classList.remove('muted');
    } else {
      this.bgMusic.pause();
      this.speakerCursor?.classList.add('muted');
    }
  }

  public getMusicState(): boolean {
    return this.isMusicPlaying;
  }

  private mouseMoveHandler!: (e: MouseEvent) => void;
  private clickHandler!: (e: MouseEvent) => void;

  ngOnDestroy(): void {
    document.body.style.cursor = '';

    if (this.mouseMoveHandler) {
      document.removeEventListener('mousemove', this.mouseMoveHandler);
    }
    if (this.clickHandler) {
      document.removeEventListener('click', this.clickHandler);
    }
  }
}