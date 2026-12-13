import { useState } from 'react';
import { Download, Eye, EyeOff, FileText } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function Resume() {
  const [showPreview, setShowPreview] = useState(false);
  const { personal } = PORTFOLIO_CONFIG;

  return (
    <section id="resume" className="border-b border-line py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            index="08"
            label="Curriculum Vitae"
            title="More About My Journey."
            subtitle="Download my latest resume or inspect it directly in the browser."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="border border-line bg-surface-elevated p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-line bg-surface">
                  <FileText className="h-5 w-5 text-ink" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                    PDF Document
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-ink">
                    {personal.resume.downloadFilename}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-secondary">
                    Includes education at I.K. Gujral Punjab Technical University, internship
                    experience at Cognifyz IT Solutions, project highlights, and verified
                    certifications.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  as="a"
                  href={personal.resume.publicPath}
                  download={personal.resume.downloadFilename}
                  variant="primary"
                  size="lg"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </Button>

                <Button
                  type="button"
                  onClick={() => setShowPreview((prev) => !prev)}
                  variant="secondary"
                  size="lg"
                  aria-expanded={showPreview}
                >
                  {showPreview ? (
                    <>
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                      <span>Hide Preview</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>Preview PDF</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            {showPreview && (
              <div className="mt-8 border-t border-line pt-6">
                <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  <span>In-Browser Preview</span>
                  <a
                    href={personal.resume.publicPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline underline-offset-4"
                  >
                    Open in New Tab
                  </a>
                </div>
                <div className="overflow-hidden border border-line bg-surface">
                  <iframe
                    src={`${personal.resume.publicPath}#view=FitH`}
                    title="Divyanshu Raj Resume PDF Preview"
                    className="h-[560px] w-full sm:h-[680px]"
                  />
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
