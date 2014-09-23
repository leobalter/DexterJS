/* API Ref: http://api.qunitjs.com */
/* globals Dexter:true */

(function() {
    'use strict';

    var Timer = {

        timerArray: [],

        init: function() {
            window.setTimeout = this.fakeSetTimeout;
            window.setInterval = this.fakeSetInterval;

            return this;
        },

        tick: function(n) {
            var arrayTimer = this.timerArray,
                index = 0;

            for (; index < arrayTimer.length; index++) {
                this.timerArray[index].time = (this.timerArray[index].time - n);

                if (arrayTimer[index].type === 'timeout'){
                    this.tickTimeout(n, index);
                }

                if (arrayTimer[index].type === 'interval'){
                    this.tickInterval(n, index);
                }
            }

        },

        fakeSetTimeout: function(callback, timer) {
            this.timerArray.push({ cb: callback, time: timer, type: 'timeout' });
        },

        fakeSetInterval: function(callback, timer) {
            this.timerArray.push({ cb: callback, time: timer, originalTime: timer, type: 'interval' });
        },

        tickTimeout: function(n, index) {
            if (this.timerArray[index].time <= 0){
                this.executeCallback(index);
                this.timerArray.splice(index - 1, 1);
            }
        },

        tickInterval: function(n, index) {
            var howManyTimesWillRun = Math.floor((n / this.timerArray[index].originalTime)) / 1;

            if (this.timerArray[index].time <= 0){
                howManyTimesWillRun++;
                this.timerArray[index].time = (this.timerArray[index].originalTime - this.timerArray[index].time);
            }

            while (howManyTimesWillRun) {
                this.executeCallback(index);
                howManyTimesWillRun--;
            }
        },

        executeCallback: function(index) {
            if (this.timerArray[index].cb === 'string'){
                /* jshint evil:true */
                eval(this.timerArray[index].cb);
            } else {
                this.timerArray[index].cb();
            }
        }

    };

    // referencing to the global scope
    if ( typeof module === 'undefined' || typeof module.exports === 'undefined' ) {
        Dexter.timer = Object.create(Timer).init;
    } else {
        // for CommonJS environments, export everything
        module.exports = Object.create(Timer).init;
    }

})();
