var vows = require('vows'),
    fs = require('fs'),
    assert = require('assert');

vows.describe('filetest').addBatch({                      // Batch
    '현재 폴더에 ': {                                      // Context
        'FILE이라는 파일이 있을 경우': {                           // Sub-Context
         topic: function () {
    	    fs.stat('./FILE', this.callback);
         },
         '접근 가능해야 한다.': function (err, stat) {
              assert.isNull   (err);        // We have no error
    	      assert.isObject (stat);       // We have a stat object
  	},
  	'내용이 들어 있다.': function (err, stat) {
   		 assert.isNotZero (stat.size); // The file size is > 0
  	}
        }
    }
}).export(module); // Run it
