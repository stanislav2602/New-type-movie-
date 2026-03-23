import { Movie } from '../src/app' 

test('Making movie', () =>{
    const movie = new Movie(
        'Мстители',
        2012,
        'США',
        'Avengers Assemble!',
        ['фантастика', 'боевик', 'фэнтези', 'приключения'],
        137
    );

    expect(movie.title).toBe('Мстители');
    expect(movie.year).toBe(2012);
    expect(movie.country).toBe('США');
    expect(movie.tagline).toBe('Avengers Assemble!');
    expect(movie.genre).toEqual(['фантастика', 'боевик', 'фэнтези', 'приключения']);
    expect(movie.duration).toBe(137);
});

test('add movie cart', () => {
    const movie = new Movie('Мстители', 2012, 'США', '', [], 137);
    const cart = [];
    cart.push(movie);
    expect(cart.length).toBe(1);
    expect(cart[0]).toBe(movie);
});