import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { SportsProfile } from '../types/SportsProfile';

export const profileExportService = {
    async exportToPDF(profile: SportsProfile, elementId: string) {
        const element = document.getElementById(elementId);
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                backgroundColor: '#ffffff',
                logging: false,
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();

            const imgWidth = pageWidth;
            const imgHeight = (canvas.height * pageWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
            pdf.save(`SocioSports_Resume_${profile.sportsId}_${profile.name.replace(/\s+/g, '_')}.pdf`);

            return true;
        } catch (error) {
            console.error('PDF Export Error:', error);
            throw error;
        }
    },

    async exportToPNG(profile: SportsProfile, elementId: string) {
        const element = document.getElementById(elementId);
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                backgroundColor: '#0c1220',
            });

            const link = document.createElement('a');
            link.download = `SocioSports_Profile_${profile.sportsId}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();

            return true;
        } catch (error) {
            console.error('PNG Export Error:', error);
            throw error;
        }
    }
};
