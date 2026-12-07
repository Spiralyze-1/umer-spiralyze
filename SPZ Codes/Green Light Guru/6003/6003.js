function spz6003() {
  if (!document.querySelector('body').classList.contains('spz_6003_v')) {
      document.querySelector('body').classList.add('spz_6003_v');
      
      // Put your test code here
      const heroSelector = document.querySelectorAll('.content-wrap')[0];
      heroSelector.classList.add('hero_section');

      document.querySelector('.hero_section .solo-link').insertAdjacentHTML('beforebegin', `
          <form class="cta-wrapper">
              <input type="email" placeholder="Work email" class="spz-email" name="email" />
              <a href="https://www.greenlight.guru/medical-device-software-demo" class="button spz_button spz6003_v">Get a demo</a>
          </form>
      `);

      // add enter key functionality to the email input field
      document.querySelector('.spz-email').addEventListener('keypress', function(e) {
          if (e.key === 'Enter') {
              e.preventDefault();
              document.querySelector('.spz_button').click();
          }
      });

      document.querySelector('.popup_form_input input[name="email"]').addEventListener('keypress', function(e) {
          if (e.key === 'Enter') {
              e.preventDefault();
              document.querySelector('.popup_form_actions input[type="submit"]').click();
          }
      });

      document.addEventListener('click', function(btn) {
          if (btn.target.classList.contains('spz_button')) {
              const emailInput = document.querySelector('.spz-email');

              if (emailInput) {
                  localStorage.setItem('spzAutofillEmail', emailInput.value);
              }
          }

          if (btn.target.matches('.popup_form_actions input[type="submit"]')) {
              btn.preventDefault();
              btn.stopPropagation();
              btn.stopImmediatePropagation();

              const form = btn.target.closest('.popup_form_input');
              const bottomEmailInput = form?.querySelector('input[name="email"]');

              if (bottomEmailInput) {
                  localStorage.setItem('spzAutofillEmail', bottomEmailInput.value);
              }

              window.location.href = "https://www.greenlight.guru/medical-device-software-demo";
          }
      }, true);
  }
}

spz6003();

(function() {
  //Add the following code of experiment. This code will set the cookie with the experiment name and variant name.
  
  // Set the value of squeezePage variable as per your requirement:
  // true: if you are using squeeze page (If page has form)
  // false: if you are not using squeeze page (If page does not have form)
  // 'both': if you want to set cookie as well as hidden field value (If page has form and you also want to set cookie).
  
  const squeezePage = false; // true / false / 'both'
  const expName = '6003'; //experiment name should be 1001, 1002, 1003 etc.
  const variantName = `spz_#` + expName + `_variant`; //variantName should be _variant, _true_control etc.
  const clientDomain = '.greenlight.guru'; //domain should be .spiralyze.com


  /***********************************
  ************************************
  DO NOT TOUCH
  BEYOND THIS LINE
  ******************************
  ******************************/
  const formHiddenValue = variantName;
  if (squeezePage === true) {
      window.squeezePageValue = formHiddenValue;
  } else if (squeezePage === false) {
      hiddenValue(expName, variantName);
  } else if (squeezePage === 'both') {
      hiddenValue(expName, variantName);
      window.squeezePageValue = formHiddenValue;
  }
  function hiddenValue(currentExperimentName, currentExperimentValue) {
      function setCookie(name, value, days) {
          var expires = "";
          if (days) {
              var date = new Date();
              date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
              expires = "; expires=" + date.toUTCString();
          }
          document.cookie = name + "=" + (value || "") + expires + ";domain=" + clientDomain + ";path=/";
      }

      function getCookie(name) {
          var nameEQ = name + "=";
          var ca = document.cookie.split(';');
          for (var i = 0; i < ca.length; i++) {
              var c = ca[i];
              while (c.charAt(0) == ' ') c = c.substring(1, c.length);
              if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
          }
          return null;
      }

      var ExistingExperimentName = getCookie('ExperimentName');
      var ExistingExperimentValue = getCookie('ExperimentValue');
      var ExistingExperimentNameList = ExistingExperimentName ? ExistingExperimentName.split(',') : [];

      if (!ExistingExperimentName) {
          setCookie('ExperimentName', currentExperimentName, 1);
          setCookie('ExperimentValue', currentExperimentValue, 1);
      } else if (ExistingExperimentNameList.length > 0 && ExistingExperimentNameList.indexOf(currentExperimentName) == -1) {
          setCookie('ExperimentName', ExistingExperimentName + ',' + currentExperimentName, 1);
          setCookie('ExperimentValue', ExistingExperimentValue + ',' + currentExperimentValue, 1);
      } else if (ExistingExperimentNameList.length > 0 && ExistingExperimentNameList.indexOf(currentExperimentName) > -1) {
          var existingNames = ExistingExperimentName.split(',');
          var existingValues = ExistingExperimentValue.split(',');
          var index = existingNames.indexOf(currentExperimentName);
          existingValues[index] = currentExperimentValue;
          setCookie('ExperimentName', existingNames.join(','), 1);
          setCookie('ExperimentValue', existingValues.join(','), 1);
      }
  }
}());