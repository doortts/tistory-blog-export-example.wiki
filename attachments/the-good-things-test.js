var vows = require('vows'),
    assert = require('assert');

var theGoodThings = require('./the-good-things');

var Strawberry   = theGoodThings.Strawberry,
    Banana       = theGoodThings.Banana,
    PeeledBanana = theGoodThings.PeeledBanana;

vows.describe('The Good Things').addBatch({
    '딸기는': {
        topic: new(Strawberry),

        '빨갛다': function (strawberry) {
            assert.equal (strawberry.color, '#ff0000');
        },
        '그리고 맛있다.': function (strawberry) {
            assert.isTrue (strawberry.isTasty());
        }
    },
    '바나나는': {
        topic: new(Banana),

        '껍질을 벗기면 *동기적으로*': {
            topic: function (banana) {
                return banana.peelSync();
            },
            '`PeeledBanana`를 반환한다.': function (result) {
                assert.instanceOf (result, PeeledBanana);
            }
        },
        '껍질을 벗기면 *비동기적으로*': {
            topic: function (banana) {
                banana.peel(this.callback);
            },
            '`PeeledBanana`를 반환한다.': function (err, result) {
                assert.instanceOf (result, PeeledBanana);
            }
        }
    }
}).export(module); // 테스트 스위트 익스포트(Export)

