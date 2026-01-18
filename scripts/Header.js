class Header {
  constructor() {
    this.header = document.querySelector('[data-js-header]')
    this.promo = this.header.querySelector('[data-js-header-promo]')
    this.promoContact = this.header.querySelector('[data-js-header-contact]')
    this.headerBody = this.header.querySelector('[data-js-header-body]')
    this.nav = this.headerBody.querySelector('[data-js-nav]')
    this.overlay = this.headerBody.querySelector('[data-js-header-overlay]')
    this.headerExtra = this.header.querySelector('[data-js-header-extra]')

    this.logo = this.header.querySelector('[data-js-header-logo]')
    this.mail = this.header.querySelector('[data-js-header-mail]')
    this.tel = this.header.querySelector('[data-js-header-tel]')
    this.search = this.header.querySelector('[data-js-search]')
    this.categoryButton = this.header.querySelector('[data-js-header-category-button]')
    this.price = this.header.querySelector('[data-js-header-price]')
    this.burger = this.header.querySelector('[data-js-header-burger]')

    this.init()
    this.onBurgerButtonClick()
  }

  init() {
    window.addEventListener("resize", () => {
      this.resize()
    })
    document.addEventListener('DOMContentLoaded', () => {
      this.resize()
    })
  }

  resize() {
    if (window.innerWidth < 1140) {
      this.headerExtra.appendChild(this.nav)
    }
    else {
      this.headerBody.insertBefore(this.nav, this.search)
    }

    if (window.innerWidth < 768) {
      this.headerBody.insertBefore(this.logo, this.search)
      this.overlay.appendChild(this.mail)
      this.overlay.appendChild(this.nav)
      this.headerExtra.appendChild(this.categoryButton)
      this.headerExtra.appendChild(this.price)
    }
    else {
      this.promo.insertBefore(this.logo, this.promoContact)
      this.promoContact.insertBefore(this.mail, this.tel)
      this.headerBody.prepend(this.categoryButton)
      this.headerBody.insertBefore(this.price, this.burger)
    }
  }

  onBurgerButtonClick() {
    this.burger.addEventListener('click', () => {
      this.burger.classList.toggle('is-opened')
      this.overlay.classList.toggle('is-opened')
      document.documentElement.classList.toggle('is-locked')
    })
  }
}

export default Header