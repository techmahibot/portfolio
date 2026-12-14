import {test,expect} from '@playwright/test'
// Set PORTFOLIO_URL to exercise the unbundled GitHub Pages deployment.
const url=process.env.PORTFOLIO_URL || 'http://localhost:5173/'
for(const [width,height] of [[1366,768],[390,844],[844,390]]){
 test('Portfolio at '+width+'x'+height,async({page})=>{
  await page.setViewportSize({width,height})
  await page.goto(url)
  await expect(page.locator('#room')).toHaveAttribute('data-engine','Three.js')
  await page.locator('#room').click()
  await expect(page.locator('#welcome')).toBeVisible()
  await page.mouse.move(width*.86,height*.72)
  await page.locator('#zoom').click()
  await expect(page.locator('h1')).toContainText('Mahi')
  for(const name of ['About','Projects','Contact','Resume','Home']){
   await page.locator('nav').getByRole('button',{name,exact:true}).click()
   if(name==='Projects')await expect(page.locator('.card')).toHaveCount(4)
   if(name==='Contact')await expect(page.locator('a[href^="mailto"]')).toBeVisible()
   await expect.poll(()=>page.locator('article img').evaluateAll(images=>
     images.every(img=>img.complete && img.naturalWidth>0)
   )).toBe(true)
   expect(await page.locator('main').evaluate(m=>m.scrollWidth<=m.clientWidth+1)).toBeTruthy()
  }
  await page.locator('footer').getByRole('button',{name:'Terminal'}).click()
  await page.getByLabel('Terminal input').fill('projects')
  await page.keyboard.press('Enter')
  await expect(page.locator('.card')).toHaveCount(4)
  await expect(page.locator('article h2').first()).toContainText('built')
  await page.locator('#exit').click()
  await expect(page.locator('#welcome')).toBeVisible()
  await page.locator('#overview').click()
  await expect(page.locator('.prompt')).toBeVisible()
 })
}
test('CSS fallback without WebGL',async({page})=>{
 await page.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=()=>null})
 await page.goto(url)
 await page.locator('#intro').click()
 await page.locator('#zoom').click()
 await page.getByRole('button',{name:'Contact',exact:true}).click()
 await expect(page.locator('#copy')).toBeVisible()
})
