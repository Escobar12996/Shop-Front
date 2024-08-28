import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AllEvents } from '../models/allEvents';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  providers: [ModalComponent],
})
export class ModalComponent implements OnInit {
  @Input() title!: string;
  @Output() closeModal: EventEmitter<AllEvents> = new EventEmitter();
  isOpen: boolean = false;

  constructor(private allServices: AllServices) {}

  ngOnInit(): void {
    if (!this.title) {
      console.error('Modal title no exist');
    }

    setTimeout(() => {
      this.isOpen = true;
    }, 10);
  }

  close() {
    this.isOpen = false;
    setTimeout(() => {
      this.closeModal.emit({ action: 'CLOSE' });
    }, 10);
  }
}
