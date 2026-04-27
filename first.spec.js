import {test} from "@playwright/test"
test.only("focus test",async({page})=>{
    await console.log("Only focused tests will run ::");
})
test.skip("other",async({page})=>{
    await console.log("other");
})
test.only("test 1",async({page})=>{
    await console.log("test 1");
})
test.fail("fail",async({page})=>{
    await console.log("failed tests");
})

