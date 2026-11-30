import { Component } from 'react';
//importo il bottone
import Button from './Button';

class Image extends Component {
  render() {
    return (
      <div className="image-container">
        <img src={this.props.imageUrl}/>
        <Button text={this.props.description} />
      </div>
    );
  }
}

export default Image;