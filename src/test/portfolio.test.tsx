import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { palettes, applyPaletteToRoot, getPaletteById } from '@/data/palettes';
import { ContactWidget } from '@/components/portfolio/ContactWidget';
import { HobbiesWidget } from '@/components/portfolio/HobbiesWidget';
import { ProjectsWidget } from '@/components/portfolio/ProjectsWidget';

describe('Palette system', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('style');
  });

  it('defines 9 palettes with explicit WCAG primaryForeground tokens', () => {
    expect(palettes).toHaveLength(9);
    for (const p of palettes) {
      expect(p.primary).toBeTruthy();
      expect(p.primaryForeground).toBeTruthy();
      expect(p.backgroundHsl).toBeTruthy();
    }
  });

  it('applies palette tokens consistently to :root', () => {
    const cyber = getPaletteById('cyberpunk');
    applyPaletteToRoot(cyber);
    const root = document.documentElement.style;
    expect(root.getPropertyValue('--primary')).toBe(cyber.primary);
    expect(root.getPropertyValue('--primary-foreground')).toBe(cyber.primaryForeground);
    expect(root.getPropertyValue('--bg-main')).toBe(cyber.backgroundMain);
    expect(root.getPropertyValue('--background')).toBe(cyber.backgroundHsl);
  });
});

describe('ContactWidget', () => {
  it('preserves visitor senderName in chat history after form submission', () => {
    render(<ContactWidget />);
    fireEvent.change(screen.getByPlaceholderText('Tu Nombre'), {
      target: { value: 'Carlos' },
    });
    fireEvent.change(screen.getByPlaceholderText('Tu Email'), {
      target: { value: 'carlos@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Enviar mensaje a #contacto'), {
      target: { value: 'Hola, trabajemos juntos' },
    });

    const submitBtn = screen.getByRole('button', { name: 'Enviar mensaje' });
    fireEvent.click(submitBtn);

    expect(screen.getByText('Carlos')).toBeInTheDocument();
    expect(screen.getByText('CA')).toBeInTheDocument();
  });
});

describe('HobbiesWidget', () => {
  it('toggles reaction counters interactively and appends new messages', () => {
    render(<HobbiesWidget />);
    const firstReaction = screen.getByRole('button', { name: /Reacción 🎮: 28/i });
    fireEvent.click(firstReaction);
    expect(screen.getByRole('button', { name: /Reacción 🎮: 29/i })).toBeInTheDocument();

    const input = screen.getByPlaceholderText('Escribe un mensaje en #mis-hobbies...');
    fireEvent.change(input, { target: { value: 'Gran portafolio!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }));
    expect(screen.getByText('Gran portafolio!')).toBeInTheDocument();
  });
});

describe('ProjectsWidget', () => {
  it('renders featured projects and opens detail modal', () => {
    render(
      <TooltipProvider>
        <ProjectsWidget />
      </TooltipProvider>
    );

    expect(screen.getByText('E-Commerce Platform')).toBeInTheDocument();
    const detailButtons = screen.getAllByRole('button', { name: /Ver detalles/i });
    fireEvent.click(detailButtons[0]);
    expect(screen.getByText('Acerca de este proyecto')).toBeInTheDocument();
  });
});
