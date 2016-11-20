// division-by-zero-test.js

var vows = require('vows'),
    assert = require('assert');

// 테스트 스위트(Test Suite) 만들기
vows.describe('Division by Zero').addBatch({
    '숫자를 영으로 나누면': {
        topic: function () { return 42 / 0 },

        '무한대가 나온다': function (topic) {
            assert.equal (topic, Infinity);
        }
    },
    'but when dividing zero by zero': {
        topic: function () { return 0 / 0 },

        'we get a value which': {
            'is not a number': function (topic) {
                assert.isNaN (topic);
            },
            'is not equal to itself': function (topic) {
                assert.notEqual (topic, topic);
            }
        }
    },
    'but when dividing 1 by 1': {
        topic: function() { return 1/1 },
        '1이 나와야 한다' : function (topic) {
	    assert.equal( topic, 1 );
        }
    }
}).export(module) // Run it

