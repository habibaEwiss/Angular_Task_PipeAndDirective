import { Directive, HostListener, ElementRef, Renderer2, OnDestroy } from '@angular/core';

@Directive({
  selector: '[highlightText]',
})

export class HighlightDirective implements OnDestroy {

  private colorBox!: HTMLElement;
  private colors = ['yellow', 'green', 'pink', 'lightblue'];

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('dblclick') ClickOnText() {
    this.renderer.setStyle(this.el.nativeElement, 'cursor', 'pointer');
    this.createColorBox();
  }

  private createColorBox() {
    if (this.colorBox) {4
      this.renderer.setStyle(this.colorBox, 'display', 'flex');
      return;
    }

    this.colorBox = this.renderer.createElement('div');
    this.renderer.setStyle(this.colorBox, 'position', 'absolute');
    this.renderer.setStyle(this.colorBox, 'display', 'flex');
    this.renderer.setStyle(this.colorBox, 'gap', '5px');
    this.renderer.setStyle(this.colorBox, 'marginTop', '5px');
    this.renderer.setStyle(this.colorBox, 'z-index', '1000'); 

    this.colors.forEach(color => {
      const colorDiv = this.renderer.createElement('div');
      this.renderer.setStyle(colorDiv, 'width', '20px');
      this.renderer.setStyle(colorDiv, 'height', '20px');
      this.renderer.setStyle(colorDiv, 'backgroundColor', color);
      this.renderer.setStyle(colorDiv, 'cursor', 'pointer');

      this.renderer.listen(colorDiv, 'click', () => {
        this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);
        this.renderer.setStyle(this.colorBox, 'display', 'none');
      });

      this.renderer.appendChild(this.colorBox, colorDiv);
    });

    this.renderer.appendChild(this.el.nativeElement, this.colorBox);
  }
      @HostListener('document:click', ['$event']) clickAnywhereOutsideHost(event: MouseEvent) {
    if (this.colorBox && !this.el.nativeElement.contains(event.target)) {
      this.renderer.setStyle(this.colorBox, 'display', 'none');
    }
  }

  

  ngOnDestroy() {
    if (this.colorBox) {
      this.renderer.removeChild(this.el.nativeElement, this.colorBox);
    }
  }
}
