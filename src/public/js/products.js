console.log('Bloomera products frontend javascript file');

// Hozirgi tahrirlanayotgan mahsulotning eski rasmlari ro'yxati (5 ta katak)
let existingImagesSlots = [null, null, null, null, null];

function syncExistingImagesInput() {
	const kept = existingImagesSlots.filter(Boolean);
	$('#existing-images').val(JSON.stringify(kept));
}

function resetImageSlots() {
	existingImagesSlots = [null, null, null, null, null];
	syncExistingImagesInput();
	for (let i = 1; i <= 5; i++) {
		$(`#image-section-${i}`).attr('src', '/img/upload.svg');
		$(`.delete-img-btn[data-order="${i}"]`).hide();
	}
}

$(function () {
	// NEW PRODUCT tugmasi
	$('#process-btn').on('click', () => {
		$('#product-form')[0].reset();
		$('#product-form').attr('action', '/admin/product/create');
		$('#form-title').text('NEW FLOWER / GIFT DETAIL');
		$('#create-btn').text('Create');
		$('.image-one').attr('required', true);
		resetImageSlots();

		$('.dish-container').slideDown(400);
		$('#process-btn').hide();
	});

	// CANCEL tugmasi
	$('#cancel-btn').on('click', () => {
		$('.dish-container').slideUp(200);
		$('#process-btn').show();
	});

	// EDIT tugmasi
	$('.edit-product-btn').on('click', function () {
		const btn = $(this);
		const id = btn.data('id');

		$('#product-form').attr('action', `/admin/product/${id}`);
		$('#form-title').text('UPDATE FLOWER / GIFT DETAIL');
		$('#create-btn').text('Update');

		$('.product-name').val(btn.data('name'));
		$('.product-collection').val(btn.data('collection'));
		$('.product-size').val(btn.data('size'));
		$('.product-quantity').val(btn.data('quantity'));
		$('.product-price').val(btn.data('price'));
		$('.product-left-count').val(btn.data('left'));
		$('.product-desc').val(btn.data('desc'));

		$('.image-one').removeAttr('required');
		resetImageSlots();

		// Bazadagi rasmlarni o'z katagiga chiqarish va X tugmasini ko'rsatish
		const images = btn.data('images') || [];
		images.forEach((imgPath, idx) => {
			if (idx < 5) {
				existingImagesSlots[idx] = imgPath.replace(/^\//, ''); // uploads/products/...
				$(`#image-section-${idx + 1}`).attr('src', imgPath);
				$(`.delete-img-btn[data-order="${idx + 1}"]`).show();
			}
		});
		syncExistingImagesInput();

		$('.dish-container').slideDown(400);
		$('#process-btn').hide();
	});

	// X (Delete) tugmasi bosilganda rasmni o'chirish
	$('.delete-img-btn').on('click', function () {
		const order = Number($(this).data('order'));
		const classes = [
			'image-one',
			'image-two',
			'image-three',
			'image-four',
			'image-five',
		];

		// Katakni tozalash
		existingImagesSlots[order - 1] = null;
		syncExistingImagesInput();

		$(`#image-section-${order}`).attr('src', '/img/upload.svg');
		$(`.${classes[order - 1]}`).val(''); // tanlangan yangi fayl bo'lsa uni ham tozalaydi
		$(this).hide();
	});

	// Jadvaldagi STATUS select
	$('.new-product-status').on('change', async function (e) {
		const id = e.target.id;
		const productStatus = $(`#${id}.new-product-status`).val();

		try {
			const response = await axios.post(`/admin/product/${id}`, {
				productStatus: productStatus,
			});
			const result = response.data;
			if (result && result._id) {
				$('.new-product-status').blur();
			} else {
				alert('Product update failed!');
			}
		} catch (err) {
			console.log(err);
			alert('Product update failed!');
		}
	});
});

function validateForm() {
	const productName = $('.product-name').val();
	const productPrice = $('.product-price').val();
	const productLeftCount = $('.product-left-count').val();
	const productCollection = $('.product-collection').val();

	if (
		productName === '' ||
		productPrice === '' ||
		productLeftCount === '' ||
		productCollection === ''
	) {
		alert('Please insert all required details!');
		return false;
	}
	return true;
}

function previewFileHandler(inputImg, order) {
	const imgClassName = inputImg.className;
	const file = $(`.${imgClassName}`).get(0).files[0];
	if (!file) return;

	const fileType = file['type'];
	const validImageType = ['image/jpg', 'image/jpeg', 'image/png', 'image/webp'];

	if (!validImageType.includes(fileType)) {
		alert('Please insert only jpg, jpeg, png and webp formats!');
		return;
	}

	// Agar bu katakda eski rasm bo'lgan bo'lsa, yangisi bilan almashtirilgani uchun eskisini ro'yxatdan olib tashlaymiz
	existingImagesSlots[order - 1] = null;
	syncExistingImagesInput();

	const reader = new FileReader();
	reader.onload = function () {
		$(`#image-section-${order}`).attr('src', reader.result);
		$(`.delete-img-btn[data-order="${order}"]`).show();
	};
	reader.readAsDataURL(file);
}
