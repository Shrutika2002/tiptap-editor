import { Extension } from '@tiptap/core';

const AutoPagination = Extension.create({
  name: 'autoPagination',

  onUpdate() {
    requestAnimationFrame(() => {
      const pages = document.querySelectorAll('.page');

      // Work page-by-page and move overflowing blocks forward
      const pageArray = Array.from(pages);

      pageArray.forEach((page, index) => {
        // Determine visible page height dynamically (works for fullscreen)
        const maxHeight = page.clientHeight || page.getBoundingClientRect().height;

        // Keep moving the last content block until the content fits
        while (true) {
          const blocks = Array.from(page.children);

          // Separate header/footer and content blocks
          const header = page.querySelector('.page-header');
          const footer = page.querySelector('.page-footer');
          const contentBlocks = blocks.filter(
            (b) => b !== header && b !== footer
          );

          // If there are fewer than 2 content blocks, stop (keep at least one)
          if (contentBlocks.length < 2) break;

          // Calculate available content space inside the page
          const computed = window.getComputedStyle(page);
          const paddingTop = parseFloat(computed.paddingTop) || 0;
          const paddingBottom = parseFloat(computed.paddingBottom) || 0;
          const headerHeight = header ? header.offsetHeight : 0;
          const footerHeight = footer ? footer.offsetHeight : 0;
          const available = maxHeight - headerHeight - footerHeight - paddingTop - paddingBottom - 2; // small safety gap

          // Sum content blocks heights
          const contentHeight = contentBlocks.reduce((sum, el) => sum + el.offsetHeight, 0);

          // If content fits, stop
          if (contentHeight <= available) break;

          // Otherwise move the last content block
          const lastBlock = contentBlocks[contentBlocks.length - 1];

          let nextPage = pageArray[index + 1] || document.querySelectorAll('.page')[index + 1];
          if (!nextPage) {
            nextPage = document.createElement('div');
            // copy classes and data-size from current page to keep consistent layout
            nextPage.className = page.className || 'page';
            const dataSize = page.getAttribute('data-size');
            if (dataSize) nextPage.setAttribute('data-size', dataSize);

            // create header/footer skeleton so new page layout matches
            nextPage.innerHTML = `
              <div class="page-header"><p></p></div>
              <div class="page-content"></div>
              <div class="page-footer"><p></p></div>
            `;

            page.after(nextPage);
            pageArray.splice(index + 1, 0, nextPage);
          }

          // Insert moved block before footer (or into .page-content if present)
          const targetContent = nextPage.querySelector('.page-content');
          const nextFooter = nextPage.querySelector('.page-footer');
          if (targetContent) targetContent.appendChild(lastBlock);
          else if (nextFooter) nextFooter.before(lastBlock);
          else nextPage.appendChild(lastBlock);
        }
      });
    });
  },
});

export default AutoPagination;
