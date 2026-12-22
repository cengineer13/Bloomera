console.log('Bloomera products frontend javascript file');

$(function () {
	// NEW PRODUCT tugmasi — formani tozalab CREATE rejimida ochish
	$('#process-btn').on('click', () => {
		$('#product-form')[0].reset();
		$('#product-form').attr('action', '/admin/product/create');
		$('#form-title').text('NEW FLOWER / GIFT DETAIL');
		$('#create-btn').text('Create');
		$('.image-one').attr('required', true);
		for (let i = 1; i <= 5; i++) {
			$(`#image-section-${i}`).attr('src', '/img/upload.svg');
		}

		$('.dish-container').slideDown(400);
		$('#process-btn').hide();
	});

	// CANCEL tugmasi — formani yopish
	$('#cancel-btn').on('click', () => {
		$('.dish-container').slideUp(200);
		$('#process-btn').show();
	});

	// EDIT tugmasi — formani UPDATE rejimida ochish va ma'lumotlarni to'ldirish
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

		// Update paytida rasm yuklash majburiy emas, eski rasm preview'da turadi
		$('.image-one').removeAttr('required');
		$('#image-section-1').attr('src', btn.data('image') || '/img/upload.svg');

		$('.dish-container').slideDown(400);
		$('#process-btn').hide();
	});

	// Jadvaldagi STATUS select o'zgarganda tezkor yangilash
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
	} else {
		const reader = new FileReader();
		reader.onload = function () {
			$(`#image-section-${order}`).attr('src', reader.result);
		};
		reader.readAsDataURL(file);
	}
}
