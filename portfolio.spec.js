import {test,expect} from '@playwright/test'
for(const [width,height] of [[1366,768],[390,844],[844,390]]){
 test('Portfolio at '+width+'x'+height,async({page})=>{
  await page.setViewportSize({width,height})
  await page.goto('http://localhost:5173/')
  await expect(page.locator('#room')).toHaveAttribute('data-engine','Three.js')
  await page.locator('#room').click()
  await expect(page.locator('h1')).toContainText('Mahi')
  for(const name of ['About','Projects','Contact','Resume','Home']){
   await page.locator('nav').getByRole('button',{name,exact:true}).click()
   if(name==='Projects')await expect(page.locator('.card')).toHaveCount(4)
   if(name==='Contact')await expect(page.locator('a[href^="mailto"]')).toBeVisible()
   expect(await page.locator('main').evaluate(m=>m.scrollWidth<=m.clientWidth+1)).toBeTruthy()
  }
  await page.locator('footer').getByRole('button',{name:'Terminal'}).click()
  await page.getByLabel('Terminal input').fill('projects')
  await page.keyboard.press('Enter')
  await expect(page.locator('.card')).toHaveCount(4)
  await page.locator('#exit').click()
  await expect(page.locator('#intro')).toBeEnabled()
 })
}
test('CSS fallback without WebGL',async({page})=>{
 await page.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=()=>null})
 await page.goto('http://localhost:5173/')
 await page.locator('#intro').click()
 await page.getByRole('button',{name:'Contact',exact:true}).click()
 await expect(page.locator('#copy')).toBeVisible()
})
