'use client';

import {useEffect} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {ArrowRight, X} from 'lucide-react';
import {ProjectItem} from '../data/businessInfo';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({project, onClose}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const quoteHref = `/contact?scope=${encodeURIComponent(
    project.category === 'Commercial' ? 'Interior & Exterior' : project.category
  )}&sector=${encodeURIComponent(
    project.category === 'Commercial' ? 'Commercial' : 'Domestic'
  )}&note=${encodeURIComponent(`Similar to project: ${project.title}`)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0D1016]/80 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white text-[#141820] rounded-xl overflow-hidden border border-[#141820]/15 shadow-2xl max-h-[90vh] flex flex-col"
      >
        <div className="relative w-full aspect-[16/9] bg-[#E4E7EC] shrink-0">
          <Image
            src={project.afterImage}
            alt={project.afterAlt}
            fill
            sizes="(min-width: 672px) 672px, 100vw"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-[#141820]/85 text-white flex items-center justify-center hover:bg-[#141820] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#1B3B6F]">
              {project.category} · {project.location}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-semibold text-[#141820] mt-1"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-[1.65] text-[#141820]/80">
              {project.summary}
            </p>
          </div>

          <div className="border-t border-[#141820]/12 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-[#141820]/55">Surfaces Completed</p>
              <p className="font-medium text-[#141820] mt-1">
                {project.surfaces}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#141820]/55">Coating System</p>
              <p className="font-medium text-[#141820] mt-1">
                {project.coatings}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#141820]/55">Turnaround</p>
              <p className="font-mono font-medium tabular-nums text-[#141820] mt-1">
                {project.duration}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#141820]/12 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#141820] border border-[#141820]/15 rounded-lg hover:border-[#141820]/35 transition-colors cursor-pointer"
            >
              Close
            </button>
            <Link
              href={quoteHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors whitespace-nowrap"
            >
              <span>Request Similar Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
