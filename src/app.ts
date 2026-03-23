export class Movie {
  private _title: string;
  private _year: number;
  private _country: string;
  private _tagline: string;
  private _genre: string[];
  private _duration: number;

  constructor(
    title: string,
    year: number,
    country: string,
    tagline: string,
    genre: string[],
    duration: number
  ){
    this._title = title;
    this._year = year;
    this._country = country;
    this._tagline = tagline;
    this._genre = genre;
    this._duration = duration;
  }

  get title() { return this._title; }
  get year() { return this._year; }
  get country() { return this._country; }
  get tagline() { return this._tagline; }
  get genre() { return this._genre; }
  get duration() { return this._duration; }
}