var vows = require('vows'),
    assert = require('assert');

vows.describe('Array').addBatch({                      // Batch
    '어떤 배열이 ': {                                      // Context
        '3개의 element를 가진 배열일 경우': {                           // Sub-Context
            topic: [1, 2, 3],                          // Topic

            'length가 3이 된다.': function (topic) {    // Vow
                assert.equal(topic.length, 3);
            }
        },
        '아무런 elements도 가지고 있지 않을 경우': {                        // Sub-Context
            topic: [],                                 // Topic

            'length는 0이 되고': function (topic) {    // Vow
                assert.equal(topic.length, 0);
            },
            '`pop()`이 호출되었을 때, *undefined*를 반환한다.': function (topic) {
                assert.isUndefined(topic.pop());
            }
        }
    }
}).export(module); // Run it
