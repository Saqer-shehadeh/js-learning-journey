// ============================================================================
// simplePromises - Understanding Callbacks vs. Promises in Asynchronous JS
// ============================================================================

// ----------------------------------------------------------------------------
// 1. CALLBACK HELL EXAMPLE (Commented out for educational comparison)
// ----------------------------------------------------------------------------
/*
setTimeout(function () {
  document.getElementById("title").style.visibility = "visible";
  setTimeout(function () {
    document.getElementById("title1").style.visibility = "visible";
    setTimeout(function () {
      document.getElementById("title2").style.visibility = "visible";
      setTimeout(function () {
        document.getElementById("title3").style.visibility = "visible";
        setTimeout(function () {
          document.getElementById("title4").style.visibility = "visible";
        }, 1000);
      }, 1000);
    }, 1000);
  }, 1000);
}, 2000);
*/

// ----------------------------------------------------------------------------
// 2. BASIC PROMISE CHAINING EXAMPLE (Commented out for comparison)
// ----------------------------------------------------------------------------
/*
function showTitle(titleElement) {
  titleElement.style.visibility = "visible";
}

let showTitles = new Promise((resolve, reject) => {
  setTimeout(function () {
    let title = document.getElementById("title");
    showTitle(title);
    resolve();
  }, 2000);
});

showTitles
  .then(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        showTitle(document.getElementById("title1"));
        resolve();
      }, 1000);
    });
  })
  .then(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        showTitle(document.getElementById("title2"));
        resolve();
      }, 1000);
    });
  })
  .then(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        showTitle(document.getElementById("title3"));
        resolve();
      }, 1000);
    });
  })
  .then(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        showTitle(document.getElementById("title4"));
        resolve();
      }, 1000);
    });
  });
*/

// ----------------------------------------------------------------------------
// 3. ENHANCED PROMISE HELPER FUNCTION (Active Code)
// ----------------------------------------------------------------------------

/**
 * Make an element visible.
 * @param {HTMLElement} titleElement 
 */
function showTitle(titleElement) {
  if (titleElement) {
    titleElement.style.visibility = "visible";
  }
}

/**
 * Delays visibility of a DOM element using ES6 Promises.
 * @param {string} id - The ID of the target DOM element.
 * @param {number} delay - The delay time in milliseconds.
 * @returns {Promise<void>}
 */
function showTitleAfterDelay(id, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const titleComponent = document.getElementById(id);
      if (!titleComponent) {
        reject(new Error(`Element with id "${id}" not found in DOM`));
        return;
      }
      
      console.log(`Element #${id} is now visible after ${delay}ms`);
      showTitle(titleComponent);
      resolve();
    }, delay);
  });
}

// Execute the enhanced promise chain sequentially
showTitleAfterDelay("title", 2000)
  .then(() => showTitleAfterDelay("title1", 1000))
  .then(() => showTitleAfterDelay("title2", 1000))
  .then(() => showTitleAfterDelay("title3", 1000))
  .then(() => showTitleAfterDelay("title4", 1000))
  .catch((error) => {
    console.error("An error occurred during promise resolution:", error.message);
  });
