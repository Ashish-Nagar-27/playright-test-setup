import { test, devices } from '@playwright/test'

// // Emulate an iPhone environment
// test.use({
//   ...devices['iPhone 14'], // You can change this to 'iPhone 13', 'iPhone 12', etc.
// })

test('test browser', async ({ page }) => {
  // Listen for POST requests to inspect API data
  page.on('request', request => {
    if (request.method() === 'POST') {
      console.log(`\n[POST Request] ${request.url()}`)
      console.log('Post Data:', request.postData())
    }
  })

  page.on('response', async response => {
    if (response.request().method() === 'POST') {
      console.log(`\n[POST Response] ${response.url()} (Status: ${response.status()})`)
      try {
        console.log('Response Body:', await response.json())
      } catch (e) {
        // Ignore if not valid JSON
      }
    }
  })

  // point this to wherever you want
  await page.goto('http://localhost:5173/')
  //  await page.goto('http://app.trackocity.io/')
  //await page.goto('http://localhost:5174/')
  // await page.goto('https://webinar.sannidhyabaweja.com/vsl-lp-ind')
  // keep browser open
  await page.pause()
})
