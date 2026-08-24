document.addEventListener('DOMContentLoaded', async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get('id');

  const passwordSection = document.getElementById('passwordSection');
  const viewerSection = document.getElementById('viewerSection');
  const schoolName = document.getElementById('schoolName');
  const viewerTitle = document.getElementById('viewerTitle');
  const passwordForm = document.getElementById('passwordForm');
  const passwordError = document.getElementById('passwordError');
  const unlockBtn = document.getElementById('unlockBtn');
  
  const bookContainer = document.getElementById('bookContainer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const pageIndicator = document.getElementById('pageIndicator');

  if (!projectId) {
    schoolName.innerText = 'Proyek Tidak Ditemukan';
    passwordForm.style.display = 'none';
    return;
  }

  let projectData = null;

  try {
    const doc = await db.collection('projects').doc(projectId).get();
    if (!doc.exists) {
      schoolName.innerText = 'Buku Tidak Ditemukan';
      passwordForm.style.display = 'none';
      return;
    }
    projectData = doc.data();
    schoolName.innerText = projectData.name;
    viewerTitle.innerText = projectData.name;
  } catch (error) {
    schoolName.innerText = 'Terjadi Kesalahan';
    console.error(error);
  }

  passwordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputPw = document.getElementById('bookPassword').value;
    
    if (inputPw === projectData.password) {
      passwordSection.classList.add('hidden');
      viewerSection.classList.remove('hidden');
      initBook(projectData.pages);
    } else {
      passwordError.classList.remove('hidden');
    }
  });

  function initBook(pagesArray) {
    if (!pagesArray || pagesArray.length === 0) {
      bookContainer.innerHTML = '<p class=\"text-slate-400\">Buku kosong (belum ada halaman yang diupload).</p>';
      return;
    }

    // Generate HTML for pages
    let pagesHTML = '';
    pagesArray.forEach((imgUrl, index) => {
      // First and last pages are usually hard covers
      const isHard = (index === 0 || index === pagesArray.length - 1) ? 'data-density=\"hard\"' : '';
      pagesHTML += '<div class=\"page bg-white\" ' + isHard + '><img src=\"' + imgUrl + '\" class=\"w-full h-full object-cover\"></div>';
    });
    bookContainer.innerHTML = pagesHTML;

    // Initialize PageFlip
    if (window.St && window.St.PageFlip) {
      const pageFlip = new window.St.PageFlip(bookContainer, {
          width: 400,
          height: 550,
          size: 'stretch',
          minWidth: 300,
          maxWidth: 600,
          minHeight: 400,
          maxHeight: 800,
          showCover: true,
          usePortrait: false,
          drawShadow: true
      });

      pageFlip.loadFromHTML(bookContainer.querySelectorAll('.page'));

      prevBtn.addEventListener('click', () => pageFlip.flipPrev());
      nextBtn.addEventListener('click', () => pageFlip.flipNext());

      pageFlip.on('flip', (e) => {
        pageIndicator.innerText = (e.data + 1) + ' / ' + pageFlip.getPageCount();
      });
    }
  }
});
