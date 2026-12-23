document.addEventListener('DOMContentLoaded', function () {
  const terms = Array.isArray(window.PROJECT_SHOWCASE_TERMS) ? window.PROJECT_SHOWCASE_TERMS : [];
  const termSelector = document.getElementById('term-selector');
  const selectedTermName = document.getElementById('selected-term-name');
  const termSubtitle = document.getElementById('showcase-term-subtitle');
  const categoryFilters = document.getElementById('category-filters');
  const projectSections = document.getElementById('project-sections');
  const search = document.getElementById('project-search');
  const count = document.getElementById('project-count');
  const noResults = document.getElementById('no-results');
  const termEmpty = document.getElementById('term-empty');
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const strings = {
    th: {
      search: 'ค้นหาจากชื่อหรือรายละเอียด',
      count: function (visible, total) { return 'แสดง ' + visible + ' จาก ' + total + ' กลุ่ม'; },
      noResults: 'ไม่พบกลุ่มที่ตรงกับคำค้น',
      emptyTerm: 'กำลังเตรียมข้อมูลผลงานของเทอมนี้',
      all: 'ทั้งหมด',
      teams: 'กลุ่ม',
      sectionCount: function (value) { return value + ' กลุ่ม'; },
      view: 'ดูผลงานและรูปภาพ',
      principle: 'หลักการทำงาน',
      members: 'สมาชิก',
      components: 'อุปกรณ์',
      video: 'ชมวิดีโอผลงาน',
      gallery: 'ภาพผลงาน',
      noImages: 'กลุ่มนี้ยังไม่มีรูปภาพ',
      previous: 'รูปก่อนหน้า',
      next: 'รูปถัดไป'
    },
    en: {
      search: 'Search by title or description',
      count: function (visible, total) { return 'Showing ' + visible + ' of ' + total + ' teams'; },
      noResults: 'No teams match your search.',
      emptyTerm: 'Student projects for this semester are being prepared.',
      all: 'All',
      teams: 'teams',
      sectionCount: function (value) { return value + (value === 1 ? ' team' : ' teams'); },
      view: 'View project and photos',
      principle: 'How it works',
      members: 'Members',
      components: 'Components',
      video: 'Watch project video',
      gallery: 'Project photos',
      noImages: 'No photos have been added for this team yet.',
      previous: 'Previous image',
      next: 'Next image'
    }
  };
  let activeProject = null;
  let activeImageIndex = 0;
  let lastFocusedProjectId = null;
  const requestedTermId = new URLSearchParams(window.location.search).get('term');
  const requestedTerm = terms.find(function (term) { return term.id === requestedTermId; });
  const latestTermWithProjects = terms.slice().reverse().find(function (term) {
    return Array.isArray(term.projects) && term.projects.length > 0;
  });
  let activeTerm = requestedTerm || latestTermWithProjects || terms[terms.length - 1] || null;
  let activeCategoryId = 'all';

  function currentStrings() {
    return strings[document.documentElement.lang === 'en' ? 'en' : 'th'];
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  function safeVideoUrl(value) {
    if (!value) return '';
    const url = new URL(value, document.baseURI);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  }

  function getTermProjects() {
    return activeTerm && Array.isArray(activeTerm.projects) ? activeTerm.projects : [];
  }

  function getCategories() {
    if (!activeTerm || !Array.isArray(activeTerm.categories)) return [];
    const categories = activeTerm.categories.slice();
    const hasUncategorized = getTermProjects().some(function (project) {
      return !categories.some(function (category) { return category.id === project.categoryId; });
    });
    if (hasUncategorized) {
      categories.push({
        id: 'uncategorized',
        title: 'อื่น ๆ',
        titleEn: 'Other',
        icon: '📁',
        description: ''
      });
    }
    return categories;
  }

  function projectCategoryId(project, categories) {
    return categories.some(function (category) { return category.id === project.categoryId; })
      ? project.categoryId
      : 'uncategorized';
  }

  function renderTermSelector() {
    const labels = currentStrings();
    termSelector.innerHTML = terms.map(function (term) {
      const teamCount = Array.isArray(term.projects) ? term.projects.length : 0;
      const label = document.documentElement.lang === 'en' ? (term.labelEn || term.label) : term.label;
      return '<button class="showcase-term-button" type="button" data-term-id="' + escapeHtml(term.id) + '" aria-pressed="' + (activeTerm && term.id === activeTerm.id ? 'true' : 'false') + '">' +
        escapeHtml(label) + '<span class="showcase-term-count">' + teamCount + ' ' + escapeHtml(labels.teams) + '</span>' +
      '</button>';
    }).join('');

    if (!activeTerm) {
      selectedTermName.textContent = '';
      termSubtitle.textContent = '';
      return;
    }
    selectedTermName.textContent = document.documentElement.lang === 'en'
      ? (activeTerm.labelEn || activeTerm.label)
      : activeTerm.label;
    termSubtitle.textContent = document.documentElement.lang === 'en'
      ? (activeTerm.subtitleEn || activeTerm.subtitle || '')
      : (activeTerm.subtitle || '');
  }

  function renderCategoryFilters() {
    const labels = currentStrings();
    const projects = getTermProjects();
    const categories = getCategories();
    const buttons = [{
      id: 'all',
      title: labels.all,
      count: projects.length
    }].concat(categories.map(function (category) {
      return {
        id: category.id,
        title: document.documentElement.lang === 'en' ? (category.titleEn || category.title) : category.title,
        count: projects.filter(function (project) {
          return projectCategoryId(project, categories) === category.id;
        }).length,
        icon: category.icon
      };
    }));

    categoryFilters.innerHTML = buttons.map(function (category) {
      return '<button class="showcase-filter-button" type="button" data-category-id="' + escapeHtml(category.id) + '" aria-pressed="' + (category.id === activeCategoryId ? 'true' : 'false') + '">' +
        (category.icon ? escapeHtml(category.icon) + ' ' : '') + escapeHtml(category.title) +
        '<span class="showcase-filter-count">' + category.count + '</span>' +
      '</button>';
    }).join('');
  }

  function renderCards() {
    const query = search.value.trim().toLocaleLowerCase();
    const projects = getTermProjects();
    const categories = getCategories();
    const matchingProjects = projects.filter(function (project) {
      return [project.id, project.title, project.principle].join(' ').toLocaleLowerCase().includes(query);
    });
    const visibleProjects = matchingProjects.filter(function (project) {
      return activeCategoryId === 'all' || projectCategoryId(project, categories) === activeCategoryId;
    });
    const labels = currentStrings();

    const visibleCategoryIds = activeCategoryId === 'all'
      ? categories.map(function (category) { return category.id; })
      : [activeCategoryId];
    projectSections.innerHTML = visibleCategoryIds.map(function (categoryId) {
      const category = categories.find(function (item) { return item.id === categoryId; });
      if (!category) return '';
      const categoryProjects = visibleProjects.filter(function (project) {
        return projectCategoryId(project, categories) === categoryId;
      });
      if (!categoryProjects.length) return '';
      const title = document.documentElement.lang === 'en' ? (category.titleEn || category.title) : category.title;
      const description = document.documentElement.lang === 'en'
        ? (category.descriptionEn || '')
        : (category.description || '');
      const cards = categoryProjects.map(function (project) {
        const cover = project.cover
          ? '<img class="showcase-cover" src="' + escapeHtml(project.cover) + '" alt="" loading="lazy">'
          : '<span class="showcase-cover showcase-cover-placeholder" aria-hidden="true">' + escapeHtml(project.id.toUpperCase()) + '</span>';
        return '<button class="showcase-card" type="button" data-project-id="' + escapeHtml(project.id) + '" aria-label="' + escapeHtml(labels.view + ': ' + project.title) + '">' +
          cover +
          '<span class="showcase-card-body">' +
            '<span class="showcase-card-id">' + escapeHtml(project.id) + '</span>' +
            '<span class="showcase-card-title" role="heading" aria-level="3">' + escapeHtml(project.title) + '</span>' +
            '<span class="showcase-card-principle">' + escapeHtml(project.principle) + '</span>' +
            '<span class="showcase-card-action">' + escapeHtml(labels.view) + ' →</span>' +
          '</span>' +
        '</button>';
      }).join('');
      return '<section class="showcase-category" aria-labelledby="category-' + escapeHtml(category.id) + '">' +
        '<h3 class="showcase-category-heading" id="category-' + escapeHtml(category.id) + '">' +
          (category.icon ? escapeHtml(category.icon) + ' ' : '') + escapeHtml(title) +
          '<span class="showcase-category-count">' + escapeHtml(labels.sectionCount(categoryProjects.length)) + '</span>' +
        '</h3>' +
        (description ? '<p class="showcase-category-description">' + escapeHtml(description) + '</p>' : '') +
        '<div class="showcase-grid">' + cards + '</div>' +
      '</section>';
    }).join('');
    count.textContent = labels.count(visibleProjects.length, projects.length);
    termEmpty.hidden = projects.length !== 0;
    termEmpty.textContent = labels.emptyTerm;
    noResults.hidden = projects.length === 0 || visibleProjects.length !== 0;
    noResults.textContent = labels.noResults;
  }

  function setGalleryImage(index) {
    if (!activeProject || activeProject.images.length === 0) return;
    activeImageIndex = (index + activeProject.images.length) % activeProject.images.length;
    const imagePath = activeProject.images[activeImageIndex];
    const imageAlt = activeProject.title + ' — ' + (activeImageIndex + 1);
    const mainImage = document.getElementById('gallery-image');
    const imageCount = document.getElementById('gallery-count');
    mainImage.src = imagePath;
    mainImage.alt = imageAlt;
    imageCount.textContent = (activeImageIndex + 1) + ' / ' + activeProject.images.length;
    modalContent.querySelectorAll('.showcase-thumbnail').forEach(function (thumbnail, thumbnailIndex) {
      thumbnail.setAttribute('aria-current', thumbnailIndex === activeImageIndex ? 'true' : 'false');
    });
    if (!lightbox.hidden) {
      lightboxImage.src = imagePath;
      lightboxImage.alt = imageAlt;
    }
  }

  function metadataSection(title, values) {
    if (!Array.isArray(values) || values.length === 0) return '';
    return '<section class="showcase-detail"><h3>' + escapeHtml(title) + '</h3><ul>' +
      values.map(function (value) { return '<li>' + escapeHtml(value) + '</li>'; }).join('') +
      '</ul></section>';
  }

  function renderModal(project) {
    const labels = currentStrings();
    const videoUrl = safeVideoUrl(project.videoUrl);
    const gallery = project.images.length
      ? '<section class="showcase-gallery" aria-label="' + escapeHtml(labels.gallery) + '">' +
          '<h3>' + escapeHtml(labels.gallery) + '</h3>' +
          '<div class="showcase-gallery-main">' +
            '<button class="showcase-gallery-button" id="gallery-previous" type="button" aria-label="' + escapeHtml(labels.previous) + '">‹</button>' +
            '<img class="showcase-gallery-image" id="gallery-image" src="' + escapeHtml(project.images[0]) + '" alt="" loading="lazy" tabindex="0">' +
            '<button class="showcase-gallery-button" id="gallery-next" type="button" aria-label="' + escapeHtml(labels.next) + '">›</button>' +
          '</div>' +
          '<p class="showcase-gallery-count" id="gallery-count"></p>' +
          '<div class="showcase-thumbnails" aria-label="' + escapeHtml(labels.gallery) + '">' +
            project.images.map(function (image, index) {
              return '<button class="showcase-thumbnail" type="button" data-image-index="' + index + '" aria-label="' + escapeHtml((index + 1) + ' / ' + project.images.length) + '" aria-current="' + (index === 0 ? 'true' : 'false') + '">' +
                '<img src="' + escapeHtml(image) + '" alt="" loading="lazy">' +
              '</button>';
            }).join('') +
          '</div>' +
        '</section>'
      : '<p class="showcase-detail">' + escapeHtml(labels.noImages) + '</p>';

    modalContent.innerHTML =
      '<p class="showcase-card-id">' + escapeHtml(project.id) + '</p>' +
      '<h2 id="modal-title">' + escapeHtml(project.title) + '</h2>' +
      '<section class="showcase-detail"><h3>' + escapeHtml(labels.principle) + '</h3><p>' + escapeHtml(project.principle) + '</p></section>' +
      metadataSection(labels.members, project.members) +
      metadataSection(labels.components, project.components) +
      (videoUrl ? '<p class="showcase-detail"><a class="showcase-video" href="' + escapeHtml(videoUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(labels.video) + '</a></p>' : '') +
      gallery;
    if (project.images.length) setGalleryImage(0);
  }

  function openProject(project, trigger) {
    activeProject = project;
    lastFocusedProjectId = trigger.dataset.projectId;
    renderModal(project);
    modal.hidden = false;
    document.getElementById('modal-close').focus();
  }

  function closeProject() {
    modal.hidden = true;
    lightbox.hidden = true;
    activeProject = null;
    const trigger = projectSections.querySelector('[data-project-id="' + lastFocusedProjectId + '"]');
    if (trigger) trigger.focus();
  }

  function openLightbox() {
    if (!activeProject || !activeProject.images.length) return;
    setGalleryImage(activeImageIndex);
    lightbox.hidden = false;
    document.getElementById('lightbox-close').focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    const mainImage = document.getElementById('gallery-image');
    if (mainImage) mainImage.focus();
  }

  search.addEventListener('input', renderCards);
  termSelector.addEventListener('click', function (event) {
    const button = event.target.closest('[data-term-id]');
    if (!button) return;
    activeTerm = terms.find(function (term) { return term.id === button.dataset.termId; }) || activeTerm;
    activeCategoryId = 'all';
    search.value = '';
    renderTermSelector();
    renderCategoryFilters();
    renderCards();
  });
  categoryFilters.addEventListener('click', function (event) {
    const button = event.target.closest('[data-category-id]');
    if (!button) return;
    activeCategoryId = button.dataset.categoryId;
    renderCategoryFilters();
    renderCards();
  });
  projectSections.addEventListener('click', function (event) {
    const card = event.target.closest('[data-project-id]');
    if (!card) return;
    const project = getTermProjects().find(function (item) { return item.id === card.dataset.projectId; });
    if (project) openProject(project, card);
  });
  modal.addEventListener('click', function (event) {
    if (event.target === modal) closeProject();
  });
  document.getElementById('modal-close').addEventListener('click', closeProject);
  modalContent.addEventListener('click', function (event) {
    const thumbnail = event.target.closest('[data-image-index]');
    if (thumbnail) {
      setGalleryImage(Number(thumbnail.dataset.imageIndex));
      return;
    }
    if (event.target.id === 'gallery-previous') setGalleryImage(activeImageIndex - 1);
    if (event.target.id === 'gallery-next') setGalleryImage(activeImageIndex + 1);
    if (event.target.id === 'gallery-image') openLightbox();
  });
  modalContent.addEventListener('keydown', function (event) {
    if (event.target.id === 'gallery-image' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      openLightbox();
    }
  });
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) closeLightbox();
    if (event.target.id === 'lightbox-close') closeLightbox();
    if (event.target.id === 'lightbox-previous') setGalleryImage(activeImageIndex - 1);
    if (event.target.id === 'lightbox-next') setGalleryImage(activeImageIndex + 1);
  });
  document.querySelectorAll('.lang-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      renderTermSelector();
      renderCategoryFilters();
      renderCards();
      search.placeholder = currentStrings().search;
      if (activeProject) renderModal(activeProject);
    });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !lightbox.hidden) {
      closeLightbox();
    } else if (event.key === 'Escape' && !modal.hidden) {
      closeProject();
    } else if (!modal.hidden && activeProject && activeProject.images.length && event.key === 'ArrowLeft') {
      setGalleryImage(activeImageIndex - 1);
    } else if (!modal.hidden && activeProject && activeProject.images.length && event.key === 'ArrowRight') {
      setGalleryImage(activeImageIndex + 1);
    }
  });

  search.placeholder = currentStrings().search;
  renderTermSelector();
  renderCategoryFilters();
  renderCards();
});
