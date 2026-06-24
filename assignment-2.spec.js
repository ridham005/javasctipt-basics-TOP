const add7 = require('./assignment-2')

describe('add7', function() {
    test('adds 7 to a pisitive number', function(){
        expect(add7(5)).toEqual(12);
    });
    test('add 7 to zero', function(){
        expect(add7(0)).toEqual(7);
    });
    test('add 7 to a negative number', function(){
        expect(add7(-3)).toEqual(4);
    });
});