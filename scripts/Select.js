class Select {
  selectors = {
    select: '[data-js-select]',
    selectHeader: '[data-js-select-header]',
    current: '[data-js-select-current]',
    menu: '[data-js-select-menu]',
    option: '[data-js-select-option]',
  }

  stateClasses = {
    isOpened: 'is-opened',
  }

  constructor() {
    this.select = document.querySelector(this.selectors.select)
    this.selectHeader = this.select.querySelector(this.selectors.selectHeader)
    this.current = this.select.querySelector(this.selectors.current)
    this.menu = this.select.querySelector(this.selectors.menu)
    this.options = this.select.querySelectorAll(this.selectors.option)
    this.openMenu()
    this.changeOption()
  }

  openMenu() {
    this.selectHeader.addEventListener('click', () => {
      this.menu.classList.toggle(this.stateClasses.isOpened)
    })
  }

  changeOption() {
    this.options.forEach((option) => {
      option.addEventListener('click', () => {
        this.current.innerHTML = option.innerHTML
        this.menu.classList.remove(this.stateClasses.isOpened)
      })
    })
  }
}

export default Select