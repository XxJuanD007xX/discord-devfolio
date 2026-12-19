import { toast } from 'sonner';
import { PROFILE_INFO } from '@/data/portfolio';

/**
 * Descarga el CV si existe en public/cv-juan-diego.pdf;
 * de lo contrario informa claramente al usuario sin descargar un 404.
 */
export const handleDownloadCV = async (): Promise<void> => {
  try {
    const res = await fetch(PROFILE_INFO.cvPath, { method: 'HEAD' });
    const contentType = res.headers.get('content-type') ?? '';
    if (res.ok && contentType.includes('pdf')) {
      const link = document.createElement('a');
      link.href = PROFILE_INFO.cvPath;
      link.download = 'CV-Juan-Diego-Sierra-Moreno.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success('Descargando CV en PDF...');
      return;
    }
  } catch {
    // Fallback al aviso informativo
  }

  toast.info('CV próximamente disponible en PDF', {
    description: 'Puedes contactarme directamente en el canal #contacto para recibir mi hoja de vida actualizada.',
  });
};
