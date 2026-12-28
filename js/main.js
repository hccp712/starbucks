// 스타벅스 메인 페이지 기본 인터랙션

document.addEventListener('DOMContentLoaded', function () {
  // 1. 검색 버튼 클릭
  const searchBtn = document.querySelector('.search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', function () {
      const keyword = prompt('검색어를 입력하세요.');
      if (keyword) {
        alert('"' + keyword + '" 검색 결과는 준비 중입니다.');
      }
    });
  }

  // 2. 스타벅스 프로모션 토글 버튼
  const promoBtn = document.querySelector('.promo-btn');
  if (promoBtn) {
    promoBtn.addEventListener('click', function () {
      promoBtn.classList.toggle('active');
    });
  }
});
