import { test, expect } from '../fixtures/testFixtures';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('Verify Successful Login', async ({loggedInPage})=>{
    
    await expect(loggedInPage).toHaveURL(/inventory.html/);
})

test('Verify Inventory',async ({loggedInPage})=>{
    const inventoryPage = new InventoryPage(loggedInPage);
    await inventoryPage.verifyInventoryPage();
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
})