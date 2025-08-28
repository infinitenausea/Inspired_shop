import './index.html';
import './index.scss';
import { renderFooter } from './modules/render/renderFooter';
import { renderHeader } from './modules/render/renderHeader';
import { mainPage } from './modules/mainPage/mainPage';
import { router } from './modules/router';
import { womenMainPage } from './modules/mainPage/womenMainPage';
import { menMainPage } from './modules/mainPage/menMainPage';

router.on('*', () => {
    renderHeader();
    renderFooter();
});

router.on('/', () => {
    mainPage();
});

router.on('women', () => {
    womenMainPage();
});

router.on('men', () => {
    menMainPage();
});

// setTimeout(() => {
//     router.navigate('men')
// }, 3000)

// setTimeout(() => {
//     router.navigate('women')
// }, 6000)

router.resolve();