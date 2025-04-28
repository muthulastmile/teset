import React from 'react';
import './LibraryModal.css';
import { librariesList } from '../surface-library/constants';
import { Modal } from 'antd';

interface LibraryModalProps {
    showLibraryModal: boolean;
    template: string,
    onModalClose: () => void;
    onLibraryUpload: (title: string) => void;
}

export const LibraryModal: React.FC<LibraryModalProps> = ({showLibraryModal, template, onModalClose, onLibraryUpload}) => {
    const templateLibrariesList = template === "wall-staging" ? librariesList.filter(library => library['en'].category === 'Wall') : librariesList.filter(library => library['en'].category === 'Floor');

    return(
        <div>
          <Modal
          title="Choose from Library"
          open={showLibraryModal}
          onCancel={onModalClose} // Close the second modal
          footer={null}
          >
            {/* Your content for the library modal */}
            <div>
              <p>Select a product from the library</p>
                <div className="library-images">
                  {
                    templateLibrariesList.map(templateLibrary => (
                      <img
                        src={`/images/${templateLibrary['en'].img_thumbnail}`}
                        style={{ width: "40px", height: "40px" }}
                        alt="Thumbnail"
                        onClick={() => onLibraryUpload(templateLibrary['en'].title)}
                      />
                    ))
                  }
              </div>
            </div>
          </Modal>
        </div>
    );
}