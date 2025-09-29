// Page navigation functions
function showMain() {
  hideAllPages()
  document.getElementById("main-page").classList.add("active")
}

function showLogin() {
  hideAllPages()
  document.getElementById("login-page").classList.add("active")
}

function showRegister() {
  hideAllPages()
  document.getElementById("register-page").classList.add("active")
}

function showGuest() {
  hideAllPages()
  document.getElementById("guest-page").classList.add("active")
}

function showRoleSelection() {
  hideAllPages()
  document.getElementById("role-selection-page").classList.add("active")
}

function hideAllPages() {
  const pages = document.querySelectorAll(".page")
  pages.forEach((page) => page.classList.remove("active"))
}

// Form validation functions
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function validatePhone(phone) {
  const phoneRegex = /^[\d\s\-+$$$$]+$/
  return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10
}

function validatePassword(password) {
  return password.length >= 6
}

function showError(inputId, message) {
  const inputGroup = document.getElementById(inputId).parentElement
  inputGroup.classList.add("error")

  let errorElement = inputGroup.querySelector(".error-message")
  if (!errorElement) {
    errorElement = document.createElement("div")
    errorElement.className = "error-message"
    inputGroup.appendChild(errorElement)
  }

  errorElement.textContent = message
  errorElement.classList.add("show")
}

function clearError(inputId) {
  const inputGroup = document.getElementById(inputId).parentElement
  inputGroup.classList.remove("error")

  const errorElement = inputGroup.querySelector(".error-message")
  if (errorElement) {
    errorElement.classList.remove("show")
  }
}

function showSuccess(containerId, message) {
  const container = document.querySelector(`#${containerId} .form-container`)

  let successElement = container.querySelector(".success-message")
  if (!successElement) {
    successElement = document.createElement("div")
    successElement.className = "success-message"
    container.insertBefore(successElement, container.firstChild)
  }

  successElement.textContent = message
  successElement.classList.add("show")

  // Hide success message after 5 seconds
  setTimeout(() => {
    successElement.classList.remove("show")
  }, 5000)
}

// Login form handling
document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault()

  const username = document.getElementById("username").value.trim()
  const password = document.getElementById("password").value

  // Clear previous errors
  clearError("username")
  clearError("password")

  let hasErrors = false

  // Validate username
  if (!username) {
    showError("username", "El usuario es requerido")
    hasErrors = true
  }

  // Validate password
  if (!password) {
    showError("password", "La contraseña es requerida")
    hasErrors = true
  }

  if (!hasErrors) {
    // Simulate login process
    console.log("Login attempt:", { username, password })
    showSuccess("login-page", "¡Inicio de sesión exitoso! Redirigiendo...")

    // Reset form
    this.reset()

    // Simulate redirect after 2 seconds
    setTimeout(() => {
      alert("¡Bienvenido a AGROTECH!")
      showMain()
    }, 2000)
  }
})

// Registration form handling
document.getElementById("register-form").addEventListener("submit", function (e) {
  e.preventDefault()

  const formData = {
    name: document.getElementById("reg-name").value.trim(),
    email: document.getElementById("reg-email").value.trim(),
    docType: document.getElementById("doc-type").value,
    docNumber: document.getElementById("doc-number").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    password: document.getElementById("reg-password").value,
    confirmPassword: document.getElementById("confirm-password").value,
  }

  // Clear previous errors
  Object.keys(formData).forEach((key) => {
    const inputId =
      key === "name"
        ? "reg-name"
        : key === "email"
          ? "reg-email"
          : key === "docType"
            ? "doc-type"
            : key === "docNumber"
              ? "doc-number"
              : key === "password"
                ? "reg-password"
                : key === "confirmPassword"
                  ? "confirm-password"
                  : key
    clearError(inputId)
  })

  let hasErrors = false

  // Validate name
  if (!formData.name) {
    showError("reg-name", "El nombre completo es requerido")
    hasErrors = true
  }

  // Validate email
  if (!formData.email) {
    showError("reg-email", "El correo electrónico es requerido")
    hasErrors = true
  } else if (!validateEmail(formData.email)) {
    showError("reg-email", "Ingrese un correo electrónico válido")
    hasErrors = true
  }

  // Validate document type
  if (!formData.docType) {
    showError("doc-type", "Seleccione un tipo de documento")
    hasErrors = true
  }

  // Validate document number
  if (!formData.docNumber) {
    showError("doc-number", "El número de documento es requerido")
    hasErrors = true
  }

  // Validate phone
  if (!formData.phone) {
    showError("phone", "El teléfono es requerido")
    hasErrors = true
  } else if (!validatePhone(formData.phone)) {
    showError("phone", "Ingrese un número de teléfono válido")
    hasErrors = true
  }

  // Validate password
  if (!formData.password) {
    showError("reg-password", "La contraseña es requerida")
    hasErrors = true
  } else if (!validatePassword(formData.password)) {
    showError("reg-password", "La contraseña debe tener al menos 6 caracteres")
    hasErrors = true
  }

  // Validate password confirmation
  if (!formData.confirmPassword) {
    showError("confirm-password", "Confirme su contraseña")
    hasErrors = true
  } else if (formData.password !== formData.confirmPassword) {
    showError("confirm-password", "Las contraseñas no coinciden")
    hasErrors = true
  }

  if (!hasErrors) {
    // Simulate registration process
    console.log("Registration attempt:", formData)
    showSuccess("register-page", "¡Registro exitoso! Ahora selecciona tu rol.")

    // Reset form
    this.reset()

    // Guardar flag en localStorage para mostrar selección de roles
    setTimeout(() => {
      localStorage.setItem("showRoleSelection", "1")
      showRoleSelection()
    }, 2000)
  }
})

function selectRole(role) {
  console.log("Selected role:", role)

  // Show success message based on selected role
  const message =
    role === "comprador"
      ? "¡Perfecto! Te has registrado como comprador. Ahora puedes explorar productos y servicios agrícolas."
      : "¡Excelente! Te has registrado como vendedor. Ahora puedes ofrecer tus productos y servicios."

  alert(message)

  // Redirect to main page after role selection
  setTimeout(() => {
    showMain()
  }, 1000)
}

// Clear errors on input focus
document.querySelectorAll("input, select").forEach((input) => {
  input.addEventListener("focus", function () {
    clearError(this.id)
  })
})

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  // Si hay flag de selección de roles, mostrar esa página y limpiar flag
  if (localStorage.getItem("showRoleSelection") === "1") {
    localStorage.removeItem("showRoleSelection")
    showRoleSelection()
  } else {
    showMain()
  }
})
