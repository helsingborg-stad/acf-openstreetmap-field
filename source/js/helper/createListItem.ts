class ListItemHelper {
    constructor(private language: any) {}

    public createLayerGroupListItem(title: string): HTMLLIElement {
        const li = document.createElement('li');
        li.classList.add('button', 'button-large');

        const wrapper = document.createElement('span');
        wrapper.style.cssText = 'display: flex; justify-content: space-between; align-items: center; width: 100%;';

        const titleElement = document.createElement('span');
        titleElement.setAttribute('data-js-title', '');
        titleElement.textContent = title;

        const editElement = document.createElement('span');
        editElement.classList.add('acf-openstreetmap__edit-layer-group');
        editElement.setAttribute('data-js-edit', '');
        editElement.textContent = this.language?.edit ?? 'edit';

        wrapper.append(titleElement, editElement);

        const arrow = document.createElement('div');
        arrow.classList.add('line-horizontal', 'arrow-right');

        li.append(wrapper, arrow);
        return li;
    }

    public createMarkerListItem(title: string, color: string): HTMLLIElement {
        const li = document.createElement('li');
        li.classList.add('button');
        li.style.borderRadius = '20px';

        const wrapper = document.createElement('span');
        wrapper.style.cssText = 'display: flex; align-items: center; gap: .25rem;';

        const dot = document.createElement('span');
        dot.style.cssText = 'border-radius: 50%; width: .25rem; height: .25rem;';
        dot.style.backgroundColor = color;

        const titleElement = document.createElement('span');
        titleElement.setAttribute('data-js-title', '');
        titleElement.textContent = title;

        wrapper.append(dot, titleElement);
        li.appendChild(wrapper);

        return li;
    }

    public createImageOverlayListItem(title: string): HTMLLIElement {
        const li = document.createElement('li');
        li.classList.add('button');
        li.style.borderRadius = '20px';

        const titleElement = document.createElement('span');
        titleElement.style.cssText = 'border-radius: 50%; width: .25rem; height: .25rem;';
        titleElement.setAttribute('data-js-title', '');
        titleElement.textContent = title;

        li.appendChild(titleElement);

        return li;
    }
}

export default ListItemHelper;
