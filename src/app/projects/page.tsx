"use client";

import { useEffect, useState } from "react";
import SiteHeader from "@/components/SiteHeader";

const projectFilters = ["전체", "도어·중문", "몰딩·내장재", "목재·보드", "외장재"];

const projects = [
  {
    id: 1,
    category: "도어·중문",
    name: "모던 라운지 중문 현장",
    materials: "중문 · 도어 · 몰딩",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    memo: "차분한 다크 톤의 프레임과 매립 몰딩을 조합해 응접 공간의 완성도를 높인 현장입니다.",
  },
  {
    id: 2,
    category: "몰딩·내장재",
    name: "화이트 클래식 인테리어",
    materials: "몰딩 · 내장재 · 도어",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=85",
    memo: "일정한 몰딩 라인과 원톤 도어를 사용해 고급스러운 클래식 무드를 구현했습니다.",
  },
  {
    id: 3,
    category: "목재·보드",
    name: "주거공간 원목 월패널",
    materials: "합판 · 목재 · 집성판",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    memo: "자연스러운 목재 결을 살린 월패널과 가구 마감에 사용된 원목 자재 사례입니다.",
  },
  {
    id: 4,
    category: "외장재",
    name: "현대적 주택 외관 리모델링",
    materials: "외장재 · 지붕재",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    memo: "외벽과 지붕 마감의 균형을 고려해 내구성과 시각적 완성도를 함께 확보한 현장입니다.",
  },
  {
    id: 5,
    category: "도어·중문",
    name: "거실 슬림 중문 시공",
    materials: "슬림 중문 · 도어",
    image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85",
    memo: "거실과 주방을 분리하면서도 개방감을 유지하도록 슬림 프레임 중문을 적용했습니다.",
  },
  {
    id: 6,
    category: "몰딩·내장재",
    name: "호텔형 게스트룸 마감",
    materials: "내장재 · 몰딩 · 합판",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
    memo: "호텔 객실과 같은 차분한 톤의 벽체 및 문선 마감으로 통일감 있는 공간을 완성했습니다.",
  },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("전체");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedProject(null);
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const filteredProjects =
    activeFilter === "전체"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <main>
      <SiteHeader />
      <section className="projects-page">
        <header className="projects-header page-shell">
          <p className="eyebrow">DR PROJECT GALLERY</p>
          <h1>현장사진</h1>
          <p>자재와 시공 방식이 실제 공간에 어떻게 적용되었는지 확인하세요.</p>
        </header>

        <div className="project-filter page-shell" role="tablist" aria-label="현장 유형">
          {projectFilters.map((filter) => (
            <button
              type="button"
              role="tab"
              key={filter}
              aria-selected={activeFilter === filter}
              className={activeFilter === filter ? "is-active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="project-grid page-shell">
          {filteredProjects.map((project) => (
            <button
              className="project-card"
              type="button"
              key={project.id}
              onClick={() => setSelectedProject(project)}
            >
              <span
                className="project-image"
                style={{ backgroundImage: `url("${project.image}")` }}
              />
              <span className="project-card-copy">
                <small>{project.category}</small>
                <strong>{project.name}</strong>
                <span>{project.materials}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.name}
          >
            <button
              className="project-modal-close"
              type="button"
              aria-label="상세 보기 닫기"
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>
            <img src={selectedProject.image} alt={selectedProject.name} />
            <div className="project-modal-copy">
              <small>{selectedProject.category}</small>
              <h2>{selectedProject.name}</h2>
              <dl>
                <div>
                  <dt>적용 자재</dt>
                  <dd>{selectedProject.materials}</dd>
                </div>
                <div>
                  <dt>현장 메모</dt>
                  <dd>{selectedProject.memo}</dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
