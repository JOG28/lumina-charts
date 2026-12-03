import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import type { ChartTheme } from './chart.types';

export type CardTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
export type CardVariant = 'default' | 'outlined' | 'soft' | 'elevated';

/** A presentational container. Project real buttons/links for actions. */
@Component({
  selector: 'lumina-card', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-theme]': 'theme', '[attr.data-tone]': 'tone', '[attr.data-variant]': 'variant' },
  template: `
    <article [attr.aria-label]="label || title || null" [attr.aria-busy]="loading">
      @if (eyebrow || title || subtitle) {
        <div class="lumina-card__header"><div class="heading">@if (eyebrow) { <p class="eyebrow">{{eyebrow}}</p> }
          @if (title) { <h3>{{title}}</h3> } @if (subtitle) { <p class="subtitle">{{subtitle}}</p> }
        </div><div class="actions"><ng-content select="[card-actions]" /></div></div>
      }
      @if (loading) { <div class="loading" role="status"><span class="skeleton"></span>{{loadingText}}</div> }
      @else { <div class="body"><ng-content /></div><div class="lumina-card__footer"><ng-content select="[card-footer]" /></div> }
    </article>
  `,
  styles: [`
    :host{display:block;min-width:0;height:100%;--lc-surface:var(--lumina-surface,#fff);--lc-text:var(--lumina-text,#282d40);--lc-muted:var(--lumina-muted,#73798c);--lc-border:var(--lumina-border,#e6e8f0);--lc-accent:var(--lumina-accent,#7462e8);--lc-soft:#f5f3ff;--lc-good:#187d64;--lc-bad:#c13d5e;font:14px/1.6 system-ui,sans-serif;color:var(--lc-text)}
    :host([data-theme=dark]){--lc-surface:var(--lumina-surface,#1b2030);--lc-text:var(--lumina-text,#e2e5ef);--lc-muted:var(--lumina-muted,#bfc5d6);--lc-border:var(--lumina-border,#353d52);--lc-soft:#28233e;--lc-good:#65d5b3;--lc-bad:#ff99b0}
    :host([data-tone=success]){--lc-accent:var(--lc-good);--lc-soft:color-mix(in srgb,var(--lc-good) 9%,var(--lc-surface))}
    :host([data-tone=warning]){--lc-accent:#b27916;--lc-soft:color-mix(in srgb,#d39a35 10%,var(--lc-surface))}
    :host([data-tone=danger]){--lc-accent:var(--lc-bad);--lc-soft:color-mix(in srgb,var(--lc-bad) 8%,var(--lc-surface))}
    article{box-sizing:border-box;height:100%;padding:24px;background:var(--lc-surface);border:1px solid var(--lc-border);border-radius:16px;overflow-wrap:anywhere}
    :host([data-variant=outlined]) article{background:transparent;border-color:var(--lc-accent)}
    :host([data-variant=soft]) article{background:var(--lc-soft);border-color:transparent}
    :host([data-variant=elevated]) article{box-shadow:0 8px 28px #171b3010}
    .lumina-card__header{display:flex;justify-content:space-between;align-items:start;gap:16px;margin-bottom:18px}.heading{min-width:0}
    h3{font-size:15px;font-weight:650;line-height:1.4;letter-spacing:-.2px;margin:0}.eyebrow{color:var(--lc-accent);font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin:0 0 8px}.subtitle{font-size:12px;color:var(--lc-muted);margin:6px 0 0}.actions:empty{display:none}
    .body:empty{display:none}.lumina-card__footer:empty,.lumina-card__footer:has(> :empty){display:none}.lumina-card__footer{border-top:1px solid var(--lc-border);padding-top:16px;margin-top:20px;font-size:12px;color:var(--lc-muted)}
    .loading{display:grid;gap:14px;color:var(--lc-muted);font-size:12px;min-height:90px}.skeleton{display:block;width:70%;height:32px;border-radius:8px;background:var(--lc-border)}
    @media(max-width:400px){article{padding:18px}}
  `]
})
export class LuminaCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() eyebrow = '';
  @Input() label = '';
  @Input() theme: ChartTheme = 'light';
  @Input() tone: CardTone = 'neutral';
  @Input() variant: CardVariant = 'default';
  @Input() loading = false;
  @Input() loadingText = 'Cargando…';
}
