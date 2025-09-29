import { SanitizeInnerHtmlPipe } from './sanitize-inner-html.pipe';

describe('SanitizeInnerHtmlPipe', () => {
  it('create an instance', () => {
    const pipe = new SanitizeInnerHtmlPipe();
    expect(pipe).toBeTruthy();
  });
});
