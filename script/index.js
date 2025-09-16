function modalFunc() {
	const modal = document.querySelector('.cart-modal__overlay');
	const cartBtn = document.querySelector('#cart-button');

	function openModal() {
		modal.classList.add('open');
	}

	function closeModal() {
		modal.classList.remove('open');
	}

	cartBtn.addEventListener('click', () => {
		openModal();
	});

	modal.addEventListener('click', (event) => {
		if (event.target.classList.contains('cart-modal__overlay') ||
			event.target.closest('.cart-modal__header--close')
		) {
			closeModal();
		}
	});
}

function restFunc() {
	const container = document.querySelector('#rests-container');

	const restArray = [
		{
			id: 0,
			title: 'Пицца плюс',
			time: 50,
			rating: 4.5,
			price: 900,
			type: 'Пицца',
			image: 'rest-1.jpg'
		},
		{
			id: 1,
			title: 'Тануки',
			time: 50,
			rating: 4.5,
			price: 900,
			type: 'Пицца',
			image: 'rest-2.jpg'
		},
		{
			id: 2,
			title: 'FoodBand',
			time: 50,
			rating: 4.5,
			price: 900,
			type: 'Пицца',
			image: 'rest-3.jpg'
		},
		{
			id: 3,
			title: 'Жадина-пицца',
			time: 50,
			rating: 4.5,
			price: 900,
			type: 'Пицца',
			image: 'rest-4.jpg'
		},
		{
			id: 4,
			title: 'Точка еды',
			time: 50,
			rating: 4.5,
			price: 900,
			type: 'Пицца',
			image: 'rest-5.jpg'
		},
		{
			id: 5,
			title: 'PizzaBurger',
			time: 50,
			rating: 4.5,
			price: 900,
			type: 'Пицца',
			image: 'rest-6.jpg'
		},

	]

	function loading() {
		container.innerHTML = '<p style="width: 100%; text-align: center">Загрузка</p>'
	}

	function randersResrs(array) {
		container.innerHTML = '';
		array.forEach((card) => {
			container.insertAdjacentHTML('beforeend', `
				<a href="goods.html?id=${card.id}" class="products-card">
					<div class="products-card__image">
						<img src="/images/rests/${card.image}" alt="${card.image}">
					</div>
					<div class="product-card__description">
						<div class="product-card__description-row">
							<h4 class="product-card__description--title">${card.title}</h4>
							<div class="product-card__description--badge">${card.time} мин</div>
						</div>
						<div class="product-card__description-row">
							<div class="product-card__description-info">
								<div class="product-card__description-info--raiting">
									<img src="images/icons/star.svg" alt="">
									${card.rating}
								</div>
								<div class="product-card__description-info--price">
									От ${card.price} ₽
								</div>
								<div class="product-card__description-info--group">
									${card.type}
								</div>
							</div>
						</div>
					</div>
				</a>	
			`)
		});
	}

	if (container) {
		loading();
		setTimeout(() => {
			randersResrs(restArray);
		}, 1000)
	}

}

function goodsFunc() {
	const container = document.querySelector('#goods-container');

	const goodsArray = [
		{
			id: 0,
			name: 'Ролл угорь стандарт',
			text: 'Рис, угорь, соус унаги, кунжут, водоросли нори.',
			price: 250,
			image: 'good-1.jpg'
		},
		{
			id: 1,
			name: 'Калифорния лосось стандарт',
			text: 'Рис, лосось, авокадо, огурец, майонез, икра масаго, водоросли нори.',
			price: 395,
			image: 'good-2.jpg'
		},
		{
			id: 2,
			name: 'Окинава стандарт',
			text: 'Рис, креветка отварная, сыр сливочный, лосось, огурец свежий...',
			price: 250,
			image: 'good-3.jpg'
		},
		{
			id: 3,
			name: 'Цезарь маки хl',
			text: 'Рис, куриная грудка копченая, икра масаго, томат, айсберг, соус цезарь...',
			price: 250,
			image: 'good-4.jpg'
		},
		{
			id: 4,
			name: 'Ясай маки стандарт 185 г',
			text: 'Рис, помидор свежий, перец болгарский, авокадо, огурец, айсберг',
			price: 250,
			image: 'good-5.jpg'
		},
		{
			id: 5,
			name: 'Ролл с креветкой стандарт',
			text: 'Рис, водоросли нори, креветки отварные, сыр сливочный, огурцы',
			price: 250,
			image: 'good-6.jpg'
		},


	]

	function loading() {
		container.innerHTML = '<p style="width: 100%; text-align: center">Загрузка</p>'
	}

	function randersResrs(array) {
		container.innerHTML = '';
		array.forEach((card) => {
			container.insertAdjacentHTML('beforeend', `
				<div class="products-card">
					<div class="products-card__image">
						<img src="/images/goods/${card.image}" alt="good-1">
					</div>
					<div class="product-card__description">
						<div class="product-card__description-row">
							<h5 class="product-card__description--name">
								${card.name}
							</h5>
						</div>
						<div class="product-card__description-row">
							<p class="product-card__description--text">
								${card.text}
							</p>
						</div>
						<div class="product-card__description-row">
							<div class="product-card__description-controls">
								<button class="btn btn-primary">
									В корзину
									<img src="images/icons/shopping-cart-white.svg" alt="User">
								</button>
								<span class="product-card__description-controls--price">${card.price} ₽</span>
							</div>
						</div>
					</div>
				</div>	
			`)
		});
	}

	if (container) {
		loading();
		setTimeout(() => {
			randersResrs(goodsArray);
		}, 1000)
	}

}

modalFunc();
restFunc();
goodsFunc();