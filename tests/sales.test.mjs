import { test } from 'node:test'
import assert from 'node:assert/strict'
import { salesData } from '../src/cognitive-load/sample2/salesData.ts'

for (const n of [1,2]) {
  const {highestSales} = await import('../src/cognitive-load/sample2/pattern'+n+'.ts')
  test('パターン'+n+' 通常・同数・空・全優先順位',()=>{
    const snapshot = structuredClone(salesData)
    assert.equal(highestSales(salesData),salesData[5])
    assert.equal(highestSales(salesData.slice(5)),salesData[5])
    assert.equal(highestSales([]),null)
    const first = [1,1,1,1,1,1,1]
    assert.equal(highestSales([first,[...first]]),first)
    for(let i=0;i<7;i++){
      const winner = first.slice()
      winner[i]=2
      winner.fill(0,i+1)
      assert.equal(highestSales([first,winner]),winner)
      assert.equal(highestSales([winner,first]),winner)
    }
    assert.deepEqual(salesData,snapshot)
  })
  for(const name of ['bug','swap']){
    const example = await import('../src/cognitive-load/sample2/examples/'+name+'-pattern'+n+'.ts')
    test('パターン'+n+' '+name,()=>{
      assert.equal(example.highestSales(salesData),salesData[6])
      assert.equal(example.highestSales(salesData.slice(5)),salesData[6])
    })
  }
}
