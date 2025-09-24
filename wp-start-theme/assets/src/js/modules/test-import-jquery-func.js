export function testJqueryFunc1( $, startString = 'TEXT:' ) {
  const text = $('body').find('header').text();
  console.log(startString + text);
}

export function testJqueryFunc2( $ ) {
  const text = $('body').find('footer').text();
  console.log(text);
}
