class Search {

  constructor() {
    this.search = document.querySelector('[data-js-search]')
    this.nav = document.querySelector('[data-js-nav]')
    this.input = this.search.querySelector('[data-js-search-input]')
    this.button = this.search.querySelector('[data-js-search-button]')
    this.close = this.search.querySelector('[data-js-search-close]')
    this.onSearchButtonClick()
    this.onCloseButtonClick()
  }

  onSearchButtonClick() {
    this.button.addEventListener('click', () => {
      this.search.classList.add('is-opened')

      if (window.innerWidth > 1140) {
        this.nav.classList.add('is-hidden')
      }

      setTimeout(() => {
        this.button.setAttribute('type','submit')
        this.close.classList.add('is-showing')
        this.input.classList.add('is-opened')
      }, 200)
    })
  }

  onCloseButtonClick() {
    this.close.addEventListener('click', () => {
      this.input.classList.remove('is-opened')
      this.close.classList.remove('is-showing')
      this.button.setAttribute('type','button')
      this.search.classList.remove('is-opened')

      setTimeout(() => {
        this.nav.classList.remove('is-hidden')
      }, 200)
    })
  }
}

export default Search