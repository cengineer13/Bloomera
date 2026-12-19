console.log("Bloomera signup frontend javascript file");

$(function () {
  const fileTarget = $(".file-box .upload-hidden");
  let filename;

  // Rasm yuklash va preview
  fileTarget.on("change", function () {
    if (window.FileReader) {
      const uploadFile = $(this)[0].files[0];
      if (!uploadFile) return;

      const fileType = uploadFile["type"];
      const validImageType = ["image/jpg", "image/jpeg", "image/png"];

      if (!validImageType.includes(fileType)) {
        alert("Please insert only jpg, jpeg and png formats!");
        $(this).val("");
      } else {
        $(".upload-img-frame")
          .attr("src", URL.createObjectURL(uploadFile))
          .addClass("uploaded-succes");
        filename = uploadFile.name;
      }

      $(this).siblings(".upload-name").val(filename || "Choose image");
    }
  });
});

// Parolni jonli tekshirish
$(".member-password, .confirm-password").on("input", function () {
  const val = $(this).val();
  const errorBox = $(".password-error");

  if (val.length === 0) {
    errorBox.hide().text("");
    $(this).css("border-color", "");
    return;
  }

  if (val.length < 8) {
    errorBox.text("Parol kamida 8 ta belgidan iborat bo'lishi kerak!").show();
    $(this).css("border-color", "#c83e4d");
  } else if (!/[A-Z]/.test(val)) {
    errorBox.text("Kamida 1 ta katta harf bo'lishi kerak (A-Z)!").show();
    $(this).css("border-color", "#c83e4d");
  } else if (!/[0-9]/.test(val)) {
    errorBox.text("Kamida 1 ta raqam bo'lishi kerak (0-9)!").show();
    $(this).css("border-color", "#c83e4d");
  } else if (!/[@$!%*?&]/.test(val)) {
    errorBox.text("Kamida 1 ta belgi bo'lishi kerak (@, $, !, %, *, ?, &)!").show();
    $(this).css("border-color", "#c83e4d");
  } else {
    errorBox.hide().text("");
    $(this).css("border-color", "#2e7d32");
  }
});

// Submit dan oldin front-end validatsiya
function validateSignupForm() {
  const memberNick = $(".member-nick").val();
  const memberPhone = $(".member-phone").val();
  const memberPassword = $(".member-password").val();
  const confirmPassword = $(".confirm-password").val();

  if (
    memberNick === "" ||
    memberPhone === "" ||
    memberPassword === "" ||
    confirmPassword === ""
  ) {
    alert("Please insert all required inputs!");
    return false;
  }

  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!passwordRegex.test(memberPassword)) {
    $(".member-password").focus();
    alert("Parol talablarga to'liq mos kelmayapti!");
    return false;
  }

  if (memberPassword !== confirmPassword) {
    alert("Password differs, please check!");
    return false;
  }

  const fileInput = $(".member-image").get(0);
  const memberImage = fileInput && fileInput.files && fileInput.files[0]
    ? fileInput.files[0].name
    : null;

  if (!memberImage) {
    alert("Please insert flower boutique image!");
    return false;
  }

  return true;
}
